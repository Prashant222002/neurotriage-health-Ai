module.exports=function(a){const st={as:a};function asA(){const e=st.as||[];let a=0;for(let i=0;i<6;i++)e[i]!==void 0&&e[i]>=(i<3?2:3)&&a++;return a}
function asB(){const e=st.as||[];let a=0;for(let i=6;i<18;i++)a+=e[i]||0;return a}
function asDone(){const e=st.as||[];return e.length>=18&&e.slice(0,18).every(a=>a!==void 0)}return {a:asA(),b:asB(),done:asDone()};};
