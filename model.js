module.exports = events => {
  const seen=new Set();
  return events.reduce((n,event)=>{
    if(!event.id || !Number.isSafeInteger(event.delta)) throw Error('Invalid event');
    if(seen.has(event.id)) return n;
    seen.add(event.id);
    return n+event.delta;
  },0);
};
