import React from 'react';
import {render,fireEvent,waitFor,cleanup} from '@testing-library/react-native';
import App from '../App';
import scales from '../src/data/verified_preview_scales.json';
const mockAudioPlayer={play:jest.fn(),pause:jest.fn(),loop:false,volume:0};
jest.mock('expo-audio',()=>({useAudioPlayer:()=>mockAudioPlayer,setAudioModeAsync:jest.fn().mockResolvedValue(undefined)}));
jest.mock('../src/auth/nativeAuthCandidate',()=>({createNativeAuth:()=>({enabled:false,google:{}})}));
jest.mock('expo-blur',()=>({BlurView:require('react-native').View,BlurTargetView:require('react-native').View}));
jest.mock('expo-sensors',()=>({Gyroscope:{isAvailableAsync:jest.fn().mockResolvedValue(true),setUpdateInterval:jest.fn(),addListener:jest.fn(()=>({remove:jest.fn()}))}}));
jest.mock('expo-haptics',()=>({selectionAsync:jest.fn().mockResolvedValue(undefined)}));
jest.mock('expo-speech',()=>({getAvailableVoicesAsync:jest.fn().mockResolvedValue([]),stop:jest.fn().mockResolvedValue(undefined),speak:jest.fn()}));
jest.mock('expo-notifications',()=>({setNotificationChannelAsync:jest.fn().mockResolvedValue(undefined),requestPermissionsAsync:jest.fn().mockResolvedValue({status:'granted'}),scheduleNotificationAsync:jest.fn().mockResolvedValue('reminder-test'),cancelScheduledNotificationAsync:jest.fn().mockResolvedValue(undefined),AndroidImportance:{DEFAULT:3},SchedulableTriggerInputTypes:{DAILY:'daily'}}));
jest.mock('@react-native-async-storage/async-storage',()=>({getItem:jest.fn().mockResolvedValue(null),setItem:jest.fn().mockResolvedValue(null),removeItem:jest.fn().mockResolvedValue(null)}));
jest.mock('expo-secure-store',()=>({getItemAsync:jest.fn().mockResolvedValue(null),setItemAsync:jest.fn().mockResolvedValue(undefined),deleteItemAsync:jest.fn().mockResolvedValue(undefined)}));
jest.mock('react-native-safe-area-context',()=>require('react-native-safe-area-context/jest/mock').default);
afterEach(cleanup);
async function onboarding(r){await fireEvent.press(r.getByText('Continue as Guest'));await fireEvent.changeText(r.getByPlaceholderText('Age (18+ for adult screening)'),'25');await fireEvent.press(r.getByText(/I understand that NeuroTriage/));await fireEvent.press(r.getByText('BEGIN'));await waitFor(()=>r.getByText('MindCheck Hub'));}
test('Guest flow, exact catalog, GAD-7 complete all answers, preview result',async()=>{
 const r=await render(<App/>);
 await onboarding(r);await fireEvent.press(r.getByText('MindCheck Hub'));await waitFor(()=>r.getByPlaceholderText('Search screening tools'));
 await fireEvent.changeText(r.getByPlaceholderText('Search screening tools'),'GAD-7');await fireEvent.press(r.getByText('GAD-7'));
 for(let i=0;i<7;i++){await fireEvent.press(r.getByText(scales.defs.gad7.opts[0][1]));await fireEvent.press(r.getByText('Next'));}
 await fireEvent.press(r.getByText(scales.impairment.options[0][1]));await fireEvent.press(r.getByText('View preview score'));await waitFor(()=>r.getByText('0 / 21'));expect(r.getByText('Minimal')).toBeTruthy();
});
test('PHQ-9 risk warning survives result with source score',async()=>{
 const r=await render(<App/>);await onboarding(r);await fireEvent.press(r.getByText('MindCheck Hub'));await fireEvent.changeText(r.getByPlaceholderText('Search screening tools'),'PHQ-9');await fireEvent.press(r.getByText('PHQ-9'));
 for(let i=0;i<9;i++){await fireEvent.press(r.getByText(scales.defs.phq9.opts[i===8?1:0][1]));await fireEvent.press(r.getByText('Next'));}
 await fireEvent.press(r.getByText(scales.impairment.options[0][1]));await fireEvent.press(r.getByText('View preview score'));await waitFor(()=>r.getByText('1 / 27'));expect(r.getByText(/Please take this response seriously/)).toBeTruthy();
});
test('Native focus timer can start and stop without navigation error',async()=>{
 const r=await render(<App/>);await onboarding(r);await fireEvent.press(r.getByText('Daily tools'));await waitFor(()=>r.getByText(/Start & Focus/));await fireEvent.press(r.getByText(/Start & Focus/));await waitFor(()=>r.getByText('Start 25 minutes'));await fireEvent.press(r.getByText('Start 5 minutes'));expect(r.getByText('05:00')).toBeTruthy();await fireEvent.press(r.getByText('Stop timer'));expect(r.getByText('Start 5 minutes')).toBeTruthy();
});

test('Gyroscope is opt-in, can stop, and subscriptions are removed',async()=>{
 const r=await render(<App/>);await onboarding(r);await fireEvent.press(r.getByText('Daily tools'));await fireEvent.press(r.getByText('Motion garden'));
 await waitFor(()=>r.getByText('Enable motion'));const sensor=require('expo-sensors').Gyroscope;expect(sensor.addListener).not.toHaveBeenCalled();
 await fireEvent.press(r.getByText('Enable motion'));await waitFor(()=>r.getByText('Stop sensor'));expect(sensor.addListener).toHaveBeenCalledTimes(1);
 await fireEvent.press(r.getByText('Stop sensor'));await waitFor(()=>r.getByText('Enable motion'));expect(sensor.addListener.mock.results[0].value.remove).toHaveBeenCalled();
});
test('Daily planner lets user add, tick and remove a private task',async()=>{
 const r=await render(<App/>);await onboarding(r);await fireEvent.press(r.getByText('Daily tools'));await fireEvent.press(r.getByText(/Daily plan/));await waitFor(()=>r.getByPlaceholderText('Add one small task'));
 await fireEvent.changeText(r.getByPlaceholderText('Add one small task'),'Read 5 pages');await fireEvent.press(r.getByText('Add task'));await waitFor(()=>r.getByText(/Read 5 pages/));await fireEvent.press(r.getByText(/Read 5 pages/));await waitFor(()=>r.getByText('1 / 1'));
 await fireEvent.press(r.getByLabelText('Remove Read 5 pages'));await waitFor(()=>r.getByText('0 / 0'));
});
test('Optional reward card has a clear no-ad way to continue',async()=>{
 const r=await render(<App/>);await onboarding(r);await fireEvent.press(r.getByText('NeuroTriage Free'));
 await waitFor(()=>r.getByText('Rewarded video · preview only'));await fireEvent.press(r.getByText('Not now · continue free'));
 expect(r.queryByText('Rewarded video · preview only')).toBeNull();
});
test('Simplified screening keeps full catalog searchable and expandable',async()=>{
 const r=await render(<App/>);await onboarding(r);await fireEvent.press(r.getByText('MindCheck Hub'));await waitFor(()=>r.getByText('Browse all screening tools'));expect(r.queryByText('Show common tools')).toBeNull();
 await fireEvent.press(r.getByText('Browse all screening tools'));await waitFor(()=>r.getByText('Show common tools'));
 await fireEvent.press(r.getByText('Show common tools'));await waitFor(()=>r.getByText('Browse all screening tools'));
});
test('Daily tools categories expand and search finds previously hidden tools',async()=>{
 const r=await render(<App/>);await onboarding(r);await fireEvent.press(r.getByText('Daily tools'));await waitFor(()=>r.getByText('Anxiety, Panic & Sleep'));expect(r.queryByText(/90 second SOS/)).toBeNull();
 await fireEvent.press(r.getByText('Anxiety, Panic & Sleep'));await waitFor(()=>r.getByText(/90 second SOS/));await fireEvent.changeText(r.getByPlaceholderText('Find a daily tool'),'Study plan');await waitFor(()=>r.getByText(/Study plan/));
});
test('Native auth screen offers Google, email, guest and safe back path',async()=>{
 const r=await render(<App/>);expect(r.getByText('Continue with Google')).toBeTruthy();expect(r.getByText('Continue as Guest')).toBeTruthy();
 await fireEvent.press(r.getByText('Continue with Email'));await waitFor(()=>r.getByPlaceholderText('Email address'));expect(r.getByPlaceholderText('Password').props.secureTextEntry).toBeTruthy();
 await fireEvent.press(r.getByText('Back'));await waitFor(()=>r.getByText('Continue with Google'));
});
test('Reflect tools are available without an ad or purchase',async()=>{
 const r=await render(<App/>);await onboarding(r);await fireEvent.press(r.getByText('Daily tools'));await fireEvent.press(r.getByText('Anxiety, Panic & Sleep'));await fireEvent.press(r.getByText(/Sleep wind-down/));await waitFor(()=>r.getByText('Tomorrow’s priority 1'));expect(r.getByText('Start optional pause')).toBeTruthy();expect(r.getByText('Save private entry')).toBeTruthy();
});
