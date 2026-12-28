// Partition on-device encrypted health notes by account, not by current
// screen or inferred identity. A guest cannot accidentally read account notes.
function localScope(uid){
 if(uid===null||uid===undefined||uid==='')return 'guest';
 if(typeof uid!=='string'||uid.length>128||!/^[A-Za-z0-9_-]+$/.test(uid))throw Error('Invalid local account scope');
 return 'account_'+uid;
}
function keyFor(kind,uid){
 if(!['journal','mood','plan','sleep','reflection','thought'].includes(kind))throw Error('Unknown local data key');
 return 'nt_private_v2_'+kind+'_'+localScope(uid);
}
module.exports={keyFor,localScope};
