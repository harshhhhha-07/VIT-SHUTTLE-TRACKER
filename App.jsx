// 24BCI0010 - Duvuru Harshavardhan - BCSE203E - WEB PROGRAMMING - L1+L2+L29+L30

const {useState,useEffect,useRef}=React;

// ── CLOCK ───────────────────────────────────────────────────────
function Clock_H(){
  const[t,setT]=useState('');
  useEffect(()=>{
    const tick=()=>setT(new Date().toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit',second:'2-digit'}));
    tick();const id=setInterval(tick,1000);return()=>clearInterval(id);
  },[]);
  return <span className="nav-clock">🕐 {t}</span>;
}

// ── TOAST ────────────────────────────────────────────────────────
function Toast_H({msg,show}){
  return <div className={`toast${show?' show':''}`}>{msg}</div>;
}

// ── WEATHER ──────────────────────────────────────────────────────
function Weather_H(){
  const W=HARSHAVARDHAN_WEATHER;
  return(
    <div className="weather-widget">
      <span style={{fontSize:18}}>{W.icon}</span>
      <span>VIT Vellore</span>
      <span className="weather-temp">{W.temp}</span>
      <span style={{color:'var(--t3)'}}>· {W.condition} · 💧{W.humidity}</span>
    </div>
  );
}

// ── SEAT BADGE ───────────────────────────────────────────────────
function SeatBadge_H({seats,lang}){
  const L=HARSHAVARDHAN_LANG[lang];
  const cls=seats==='Available'?'s-av':seats==='Few Seats'?'s-fw':'s-fu';
  const icon=seats==='Available'?'✅':seats==='Few Seats'?'⚠️':'🚫';
  const txt=seats==='Available'?L.available:seats==='Few Seats'?L.few:L.full;
  return <span className={`seat-badge ${cls}`}>{icon} {txt}</span>;
}

// ── CROWD METER ──────────────────────────────────────────────────
function CrowdMeter_H({seats,lang}){
  const L=HARSHAVARDHAN_LANG[lang];
  const C=HARSHAVARDHAN_getCrowd(seats);
  return(
    <div className="crowd-meter">
      <div className="crowd-header">
        <span className="crowd-lbl">🚶 {L.crowd}</span>
        <span className="crowd-text" style={{color:C.color}}>{C.text}</span>
      </div>
      <div className="crowd-bar">
        <div className="crowd-fill" style={{width:`${C.pct}%`,background:C.color}}/>
      </div>
    </div>
  );
}

// ── RATING ───────────────────────────────────────────────────────
function Rating_H({busId,ratings,onRate,lang}){
  const L=HARSHAVARDHAN_LANG[lang];
  const r=ratings[busId]||{up:12,dn:2,voted:null};
  return(
    <div className="rating-row">
      <span className="rating-lbl">⭐ {L.rate}:</span>
      <button className={`rate-btn rate-up${r.voted==='up'?' voted':''}`} onClick={()=>onRate(busId,'up')}>👍 {r.up}</button>
      <button className={`rate-btn rate-dn${r.voted==='dn'?' voted':''}`} onClick={()=>onRate(busId,'dn')}>👎 {r.dn}</button>
    </div>
  );
}

// ── BUS CARD ─────────────────────────────────────────────────────
function BusCard_H({bus,isFav,onFav,ratings,onRate,onShare,toLoc,lang}){
  const L=HARSHAVARDHAN_LANG[lang];
  const next=HARSHAVARDHAN_getNext(bus.timings);
  const arrival=toLoc?HARSHAVARDHAN_getArrival(bus.location,toLoc):'--';
  const walk=HARSHAVARDHAN_WALK_TIMES[bus.stops[0]]||'3 min walk';
  console.log("24BCI0010 Duvuru Harshavardhan - Card:",bus.busNo,bus.route);
  return(
    <div className={`bus-card${isFav?' fav':''}`}>
      <div className="bus-card-top">
        <div>
          <div className="bus-num">{bus.busNo}</div>
          <p className="bus-route">🚌 {bus.route}</p>
        </div>
        <div className="card-actions">
          <SeatBadge_H seats={bus.seats} lang={lang}/>
          <button className={`action-btn${isFav?' active':''}`} onClick={()=>onFav(bus.id)}>
            {isFav?'★ '+L.saved:'☆ '+L.save}
          </button>
          <button className="action-btn" onClick={()=>onShare(bus)}>📤 {L.share}</button>
        </div>
      </div>
      <div className="bus-body">
        <div className="info-row">
          <span className="info-lbl">📍 {L.loc}</span>
          <span className="info-val">{bus.location}</span>
        </div>
        <div className="info-row">
          <span className="info-lbl">⏱ {L.next}</span>
          <span className="info-val"><span className="next-chip">{next}</span></span>
        </div>
        <div className="info-row">
          <span className="info-lbl">🏁 Arrival at {toLoc||'stop'}</span>
          <span className="info-val"><span className="next-chip">{arrival}</span></span>
        </div>
        <div className="info-row">
          <span className="info-lbl">🕐 {L.timings}</span>
          <span className="info-val" style={{fontSize:11}}>{bus.timings.join(' · ')}</span>
        </div>
        <div className="info-row">
          <span className="info-lbl">🛑 {L.stops}</span>
          <span className="info-val" style={{fontSize:11}}>{bus.stops.join(' → ')}</span>
        </div>
        <div className="info-row">
          <span className="info-lbl">🚶 {L.walk}</span>
          <span className="info-val">{walk}</span>
        </div>
        <div className="info-row">
          <span className="info-lbl">💰 Fare</span>
          <span className="gold-val">₹{bus.fare} flat</span>
        </div>
      </div>
      <CrowdMeter_H seats={bus.seats} lang={lang}/>
      <Rating_H busId={bus.id} ratings={ratings} onRate={onRate} lang={lang}/>
    </div>
  );
}

// ── CAMPUS MAP ───────────────────────────────────────────────────
function CampusMap_H(){
  return(
    <div className="map-wrap">
      <p className="sec-title">Campus <span>Map</span></p>
      <svg width="100%" viewBox="0 0 580 340" style={{maxWidth:580,display:'block',margin:'0 auto'}}>
        {/* Roads */}
        <line x1="80" y1="280" x2="500" y2="280" stroke="#f0a500" strokeWidth="3" strokeOpacity=".3"/>
        <line x1="290" y1="280" x2="290" y2="60" stroke="#f0a500" strokeWidth="3" strokeOpacity=".3"/>
        <line x1="80" y1="180" x2="500" y2="180" stroke="#f0a500" strokeWidth="2" strokeOpacity=".2"/>
        <line x1="80" y1="280" x2="80" y2="60" stroke="#f0a500" strokeWidth="2" strokeOpacity=".2"/>
        {/* Main Gate */}
        <circle cx="290" cy="300" r="14" fill="#f0a500" fillOpacity=".9"/>
        <text x="290" y="305" textAnchor="middle" fill="#000" fontSize="9" fontWeight="bold">Gate</text>
        <text x="290" y="325" textAnchor="middle" fill="#aaa" fontSize="10">Main Gate</text>
        {/* Men's Hostel */}
        <circle cx="80" cy="60" r="14" fill="#3498db" fillOpacity=".9"/>
        <text x="80" y="65" textAnchor="middle" fill="#fff" fontSize="7" fontWeight="bold">MH</text>
        <text x="80" y="88" textAnchor="middle" fill="#aaa" fontSize="9">Men's</text>
        <text x="80" y="100" textAnchor="middle" fill="#aaa" fontSize="9">Hostel</text>
        {/* Ladies Hostel */}
        <circle cx="180" cy="280" r="13" fill="#9b59b6" fillOpacity=".9"/>
        <text x="180" y="285" textAnchor="middle" fill="#fff" fontSize="7" fontWeight="bold">LH</text>
        <text x="180" y="305" textAnchor="middle" fill="#aaa" fontSize="9">Ladies</text>
        <text x="180" y="317" textAnchor="middle" fill="#aaa" fontSize="9">Hostel</text>
        {/* SJT */}
        <circle cx="500" cy="180" r="14" fill="#2ecc71" fillOpacity=".9"/>
        <text x="500" y="185" textAnchor="middle" fill="#000" fontSize="9" fontWeight="bold">SJT</text>
        <text x="500" y="205" textAnchor="middle" fill="#aaa" fontSize="9">SJT</text>
        {/* PRP */}
        <circle cx="400" cy="180" r="12" fill="#2ecc71" fillOpacity=".8"/>
        <text x="400" y="185" textAnchor="middle" fill="#000" fontSize="9" fontWeight="bold">PRP</text>
        <text x="400" y="205" textAnchor="middle" fill="#aaa" fontSize="9">PRP</text>
        {/* TT */}
        <circle cx="310" cy="180" r="12" fill="#2ecc71" fillOpacity=".7"/>
        <text x="310" y="185" textAnchor="middle" fill="#000" fontSize="9" fontWeight="bold">TT</text>
        <text x="310" y="205" textAnchor="middle" fill="#aaa" fontSize="9">TT</text>
        {/* Architecture Block */}
        <circle cx="200" cy="180" r="12" fill="#2ecc71" fillOpacity=".6"/>
        <text x="200" y="185" textAnchor="middle" fill="#000" fontSize="8" fontWeight="bold">AB</text>
        <text x="200" y="205" textAnchor="middle" fill="#aaa" fontSize="8">Arch</text>
        {/* GDN */}
        <circle cx="360" cy="280" r="11" fill="#e74c3c" fillOpacity=".8"/>
        <text x="360" y="285" textAnchor="middle" fill="#fff" fontSize="8" fontWeight="bold">GDN</text>
        {/* CDMM */}
        <circle cx="430" cy="280" r="11" fill="#e74c3c" fillOpacity=".7"/>
        <text x="430" y="285" textAnchor="middle" fill="#fff" fontSize="8" fontWeight="bold">CDMM</text>
        {/* MB */}
        <circle cx="500" cy="280" r="11" fill="#e74c3c" fillOpacity=".6"/>
        <text x="500" y="285" textAnchor="middle" fill="#fff" fontSize="8" fontWeight="bold">MB</text>
        {/* Animated bus dots */}
        <circle r="5" fill="#f0a500" opacity=".9">
          <animateMotion dur="4s" repeatCount="indefinite" path="M290,300 L290,60"/>
        </circle>
        <circle r="4" fill="#3498db" opacity=".8">
          <animateMotion dur="6s" repeatCount="indefinite" path="M500,180 L80,180"/>
        </circle>
        <circle r="4" fill="#9b59b6" opacity=".8">
          <animateMotion dur="5s" repeatCount="indefinite" path="M180,280 L500,280"/>
        </circle>
      </svg>
      <div className="map-legend">
        <div className="legend-item"><div className="legend-dot" style={{background:'#f0a500'}}/> Gate/Entry</div>
        <div className="legend-item"><div className="legend-dot" style={{background:'#3498db'}}/> Men's Hostel</div>
        <div className="legend-item"><div className="legend-dot" style={{background:'#9b59b6'}}/> Ladies Hostel</div>
        <div className="legend-item"><div className="legend-dot" style={{background:'#2ecc71'}}/> Academic Blocks</div>
        <div className="legend-item"><div className="legend-dot" style={{background:'#e74c3c'}}/> GDN/CDMM/MB</div>
        <div className="legend-item"><div className="legend-dot" style={{background:'#f0a500'}}/> Live Bus</div>
      </div>
    </div>
  );
}

// ── SCHEDULE ─────────────────────────────────────────────────────
function Schedule_H(){
  const rows=[
    {route:"Main Gate → Men's Hostel",first:"8:00 AM",last:"8:00 PM",freq:"~2 hrs",stops:2,buses:3},
    {route:"Men's Hostel → Main Gate",first:"8:00 AM",last:"8:30 PM",freq:"~2 hrs",stops:2,buses:3},
    {route:"Men's Hostel → Academic Blocks",first:"8:15 AM",last:"8:00 PM",freq:"~2 hrs",stops:5,buses:3},
    {route:"Academic Blocks → Men's Hostel",first:"8:30 AM",last:"8:30 PM",freq:"~2 hrs",stops:5,buses:2},
    {route:"Main Gate → Ladies Hostel",first:"8:10 AM",last:"8:00 PM",freq:"~2 hrs",stops:5,buses:3},
    {route:"Ladies Hostel → Main Gate",first:"8:05 AM",last:"8:30 PM",freq:"~2 hrs",stops:5,buses:3},
    {route:"Ladies Hostel → Academic Blocks",first:"8:20 AM",last:"8:20 PM",freq:"~2 hrs",stops:5,buses:3},
    {route:"Academic Blocks → Ladies Hostel",first:"8:30 AM",last:"8:00 PM",freq:"~2 hrs",stops:4,buses:2},
    {route:"Main Gate → SJT (Express)",first:"8:00 AM",last:"7:00 PM",freq:"~1 hr",stops:4,buses:3},
    {route:"Intercampus Hostels",first:"8:00 AM",last:"8:05 PM",freq:"~2 hrs",stops:3,buses:2},
  ];
  return(
    <div>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:14,flexWrap:'wrap',gap:8}}>
        <p className="sec-title">Full <span>Schedule</span></p>
        <button className="print-btn" onClick={()=>window.print()}>🖨️ Print Schedule</button>
      </div>
      <div style={{overflowX:'auto'}}>
        <table className="sch-table">
          <thead>
            <tr><th>Route</th><th>First Bus</th><th>Last Bus</th><th>Frequency</th><th>Stops</th><th>Buses</th></tr>
          </thead>
          <tbody>
            {rows.map((r,i)=>(
              <tr key={i}>
                <td>{r.route}</td>
                <td style={{color:'var(--gold)'}}>{r.first}</td>
                <td>{r.last}</td>
                <td>{r.freq}</td>
                <td>{r.stops}</td>
                <td>{r.buses}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ── TRIP PLANNER ─────────────────────────────────────────────────
function TripPlanner_H({lang}){
  const L=HARSHAVARDHAN_LANG[lang];
  const[stops,setStops]=useState(['','','']);
  const[result,setResult]=useState([]);
  const HARSHAVARDHAN_addStop=()=>setStops(s=>[...s,'']);
  const HARSHAVARDHAN_removeStop=(i)=>setStops(s=>s.filter((_,idx)=>idx!==i));
  const HARSHAVARDHAN_updateStop=(i,v)=>setStops(s=>s.map((x,idx)=>idx===i?v:x));
  const HARSHAVARDHAN_plan=()=>{
    const valid=stops.filter(Boolean);
    if(valid.length>=2)setResult(HARSHAVARDHAN_planTrip(valid));
  };
  const HARSHAVARDHAN_24BCI0010_totalTime=result.reduce((acc,s)=>acc+(s.bus?4:10),0);
  return(
    <div className="planner-wrap">
      <p className="sec-title">Trip <span>Planner</span></p>
      <p style={{color:'var(--t3)',fontSize:12,marginBottom:14}}>Plan a multi-stop journey across campus</p>
      <div className="planner-steps">
        {stops.map((stop,i)=>(
          <div className="planner-step" key={i}>
            <div className="step-num">{i+1}</div>
            <select style={{flex:1}} value={stop} onChange={e=>HARSHAVARDHAN_updateStop(i,e.target.value)}>
              <option value="">Select stop {i+1}</option>
              {HARSHAVARDHAN_locations.map(l=><option key={l} value={l}>{l}</option>)}
            </select>
            {stops.length>2&&<button className="action-btn" onClick={()=>HARSHAVARDHAN_removeStop(i)} style={{color:'var(--red)'}}>✕</button>}
          </div>
        ))}
      </div>
      <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
        <button className="icon-btn" onClick={HARSHAVARDHAN_addStop}>+ Add Stop</button>
        <button className="icon-btn" onClick={HARSHAVARDHAN_plan} style={{background:'var(--gold)',color:'#000',borderColor:'var(--gold)'}}>
          🗺️ Plan Trip
        </button>
      </div>
      {result.length>0&&(
        <div className="planner-result">
          <p style={{color:'var(--gold)',fontWeight:'bold',fontSize:13,marginBottom:10}}>
            Your Journey — Est. {HARSHAVARDHAN_24BCI0010_totalTime} min total
          </p>
          {result.map((s,i)=>(
            <div className="plan-step" key={i}>
              <span style={{color:'var(--t3)',fontSize:11,minWidth:20}}>{i+1}</span>
              <span style={{color:'var(--t2)'}}>{s.from}</span>
              <span className="plan-arrow">→</span>
              <span style={{color:'var(--t2)'}}>{s.to}</span>
              {s.bus?
                <span style={{background:'rgba(240,165,0,.1)',color:'var(--gold)',padding:'2px 8px',borderRadius:10,fontSize:11,marginLeft:'auto'}}>
                  {s.count} bus{s.count>1?'es':''}
                </span>:
                <span style={{background:'rgba(231,76,60,.1)',color:'#e74c3c',padding:'2px 8px',borderRadius:10,fontSize:11,marginLeft:'auto'}}>
                  No direct bus
                </span>
              }
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── LIVE STATS ───────────────────────────────────────────────────
function LiveStats_H(){
  const total=HARSHAVARDHAN_24BCI0010_buses.length;
  const avail=HARSHAVARDHAN_24BCI0010_buses.filter(b=>b.seats==='Available').length;
  const few=HARSHAVARDHAN_24BCI0010_buses.filter(b=>b.seats==='Few Seats').length;
  const full=HARSHAVARDHAN_24BCI0010_buses.filter(b=>b.seats==='Full').length;
  const busiest=[
    {time:"8:00 AM",level:"Very High"},
    {time:"9:00 AM",level:"High"},
    {time:"10:00 AM",level:"Moderate"},
    {time:"12:00 PM",level:"Very High"},
    {time:"1:00 PM",level:"High"},
    {time:"2:00 PM",level:"Moderate"},
    {time:"5:00 PM",level:"Very High"},
    {time:"6:00 PM",level:"High"},
    {time:"8:00 PM",level:"Low"},
  ];
  return(
    <div className="stats-dash">
      <div>
        <p className="sec-title">Live <span>Stats</span></p>
        <div className="stat-bar-item">
          <span className="sbi-label">✅ Available</span>
          <div className="sbi-bar">
            <div className="sbi-fill" style={{width:`${(avail/total)*100}%`,background:'#27ae60'}}>
              <span>{avail}</span>
            </div>
          </div>
          <span className="sbi-count">{avail}</span>
        </div>
        <div className="stat-bar-item">
          <span className="sbi-label">⚠️ Few Seats</span>
          <div className="sbi-bar">
            <div className="sbi-fill" style={{width:`${(few/total)*100}%`,background:'#e67e22'}}>
              <span>{few}</span>
            </div>
          </div>
          <span className="sbi-count">{few}</span>
        </div>
        <div className="stat-bar-item">
          <span className="sbi-label">🚫 Full</span>
          <div className="sbi-bar">
            <div className="sbi-fill" style={{width:`${(full/total)*100}%`,background:'#c0392b'}}>
              <span>{full}</span>
            </div>
          </div>
          <span className="sbi-count">{full}</span>
        </div>
      </div>
      <div>
        <p style={{color:'var(--t2)',fontWeight:'bold',fontSize:13,marginBottom:8}}>🕐 Busiest Hours</p>
        <div className="busiest-grid">
          {busiest.map((b,i)=>(
            <div className="busiest-card" key={i}>
              <p className="busiest-time">{b.time}</p>
              <p className="busiest-level" style={{color:b.level==='Very High'?'#c0392b':b.level==='High'?'#e67e22':b.level==='Moderate'?'#f0a500':'#27ae60'}}>
                {b.level}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="info-card">
        <h3>📊 Route Breakdown</h3>
        <p>33 total buses across 10 active routes covering all campus stops from 8:00 AM to 8:30 PM. Peak capacity during morning class rush (8–9 AM) and afternoon lunch break (12–1 PM). ₹20 flat fare, no change required.</p>
      </div>
    </div>
  );
}

// ── EMERGENCY ────────────────────────────────────────────────────
function Emergency_H(){
  return(
    <div>
      <p className="sec-title">Emergency <span>Contacts</span></p>
      <p style={{color:'var(--t3)',fontSize:12,marginBottom:16}}>Important VIT Vellore contact numbers</p>
      <div className="emg-grid">
        {HARSHAVARDHAN_EMERGENCY.map((e,i)=>(
          <div className="emg-card" key={i}>
            <div className="emg-left">
              <span className="emg-icon">{e.icon}</span>
              <div>
                <p className="emg-name">{e.name}</p>
                <p className="emg-sub">{e.sub}</p>
              </div>
            </div>
            <a className="call-btn" href={`tel:${e.number}`}>📞 {e.number}</a>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── MAIN APP ─────────────────────────────────────────────────────
function App_HARSHAVARDHAN_24BCI0010(){
  const[from,setFrom]=useState('');
  const[to,setTo]=useState('');
  const[seat,setSeat]=useState('All');
  const[sortBy,setSortBy]=useState('time');
  const[favs,setFavs]=useState([]);
  const[tab,setTab]=useState('search');
  const[light,setLight]=useState(false);
  const[lang,setLang]=useState('en');
  const[fontSize,setFontSize]=useState('md');
  const[annIdx,setAnnIdx]=useState(0);
  const[recent,setRecent]=useState([]);
  const[ratings,setRatings]=useState({});
  const[toast,setToast]=useState({msg:'',show:false});
  const toastTimer=useRef(null);

  const L=HARSHAVARDHAN_LANG[lang];

  useEffect(()=>{
    document.body.className=[light?'light':'',`fs-${fontSize}`].join(' ');
    console.log("24BCI0010 Duvuru Harshavardhan - Mode:",light?'Light':'Dark',"Font:",fontSize);
  },[light,fontSize]);

  useEffect(()=>{
    const id=setInterval(()=>setAnnIdx(i=>(i+1)%HARSHAVARDHAN_ANNOUNCEMENTS.length),5000);
    return()=>clearInterval(id);
  },[]);

  const HARSHAVARDHAN_showToast=(msg)=>{
    clearTimeout(toastTimer.current);
    setToast({msg,show:true});
    toastTimer.current=setTimeout(()=>setToast(t=>({...t,show:false})),3000);
  };

  const HARSHAVARDHAN_swap=()=>{const t=from;setFrom(to);setTo(t);console.log("24BCI0010 Duvuru Harshavardhan - Swapped:",to,"↔",from);};

  const HARSHAVARDHAN_selectPreset=(p)=>{setFrom(p.from);setTo(p.to);setTab('search');HARSHAVARDHAN_showToast(`Route set: ${p.from} → ${p.to}`);};

  const HARSHAVARDHAN_selectRecent=(r)=>{setFrom(r.from);setTo(r.to);setTab('search');};

  const HARSHAVARDHAN_search=()=>{
    if(from&&to){
      const key=`${from} → ${to}`;
      setRecent(prev=>{const f=prev.filter(r=>r.key!==key);return[{key,from,to},...f].slice(0,5);});
      console.log("24BCI0010 Duvuru Harshavardhan - Search:",from,"→",to);
    }
  };

  useEffect(()=>{if(from&&to)HARSHAVARDHAN_search();},[from,to]);

  const HARSHAVARDHAN_toggleFav=(id)=>{
    setFavs(prev=>{
      const isNow=prev.includes(id);
      HARSHAVARDHAN_showToast(isNow?'Removed from saved':'Saved to favorites ★');
      return isNow?prev.filter(x=>x!==id):[...prev,id];
    });
  };

  const HARSHAVARDHAN_rate=(id,type)=>{
    setRatings(prev=>{
      const r=prev[id]||{up:12,dn:2,voted:null};
      if(r.voted===type)return prev;
      const upd={...r,voted:type,up:type==='up'?r.up+1:r.up,dn:type==='dn'?r.dn+1:r.dn};
      HARSHAVARDHAN_showToast(type==='up'?'Thanks for the positive feedback!':'Feedback recorded');
      return{...prev,[id]:upd};
    });
  };

  const HARSHAVARDHAN_share=(bus)=>{
    const txt=`${bus.busNo}: ${bus.route} | ${bus.seats} | Next: ${HARSHAVARDHAN_getNext(bus.timings)} | Loc: ${bus.location} | Fare: ₹${bus.fare}`;
    if(navigator.clipboard){navigator.clipboard.writeText(txt).then(()=>HARSHAVARDHAN_showToast('Copied to clipboard!'));}
    else{HARSHAVARDHAN_showToast('Bus: '+bus.busNo+' '+bus.route);}
    console.log("24BCI0010 Duvuru Harshavardhan - Shared:",txt);
  };

  const searched=from&&to;
  const filtered=searched?HARSHAVARDHAN_24BCI0010_sort(HARSHAVARDHAN_24BCI0010_filter(from,to,seat),sortBy):[];
  const favBuses=HARSHAVARDHAN_24BCI0010_buses.filter(b=>favs.includes(b.id));
  const isPeak=HARSHAVARDHAN_isPeak();
  const avail=HARSHAVARDHAN_24BCI0010_buses.filter(b=>b.seats==='Available').length;

  return(
    <div>
      <Toast_H msg={toast.msg} show={toast.show}/>

      {/* NAV */}
      <nav>
        <div className="nav-logo">🚌 {L.title}</div>
        <div className="nav-right">
          <Clock_H/>
          <div className="a11y-row">
            <span className="a11y-lbl">A</span>
            {['sm','md','lg','xl'].map(s=>(
              <button key={s} className={`fs-btn${fontSize===s?' active':''}`} onClick={()=>setFontSize(s)}>
                {s==='sm'?'S':s==='md'?'M':s==='lg'?'L':'XL'}
              </button>
            ))}
          </div>
          <button className="icon-btn" onClick={()=>setLang(l=>l==='en'?'te':'en')}>
            {lang==='en'?'తె':'EN'}
          </button>
          <button className="icon-btn" onClick={()=>setLight(l=>!l)}>
            {light?'🌙':'☀️'}
          </button>
          <div className="nav-info">
            <span className="nav-name">Duvuru Harshavardhan</span>
            <span className="nav-regno">24BCI0010 | BCSE203E</span>
          </div>
        </div>
      </nav>

      {/* ANNOUNCEMENT */}
      <div className="ann-bar">
        <span className="ann-badge">NOTICE</span>
        <span style={{flex:1}}>{HARSHAVARDHAN_ANNOUNCEMENTS[annIdx]}</span>
        <span style={{color:'var(--gold)',fontSize:11}}>{avail} buses available now</span>
      </div>

      <div className="main">

        {/* HERO */}
        <div className="hero">
          <h1 className="hero-title">VIT <span>Shuttle</span> Tracker</h1>
          <p className="hero-sub">Real-time bus availability, seat status, next bus countdown & campus map</p>
          <div className="live-badge">
            <span className="live-dot"/>
            Live · ₹20 Flat · 8 AM – 8:30 PM · 33 Buses
          </div>
          {isPeak&&<div className="peak-alert">⚠️ Peak Hours Active — Buses fill up fast. Move to your stop early!</div>}
          <Weather_H/>
        </div>

        {/* STATS */}
        <div className="stats-row">
          <div className="stat-card"><p className="stat-number">33</p><p className="stat-label">Total Buses</p></div>
          <div className="stat-card"><p className="stat-number">{avail}</p><p className="stat-label">Available Now</p></div>
          <div className="stat-card"><p className="stat-number">10</p><p className="stat-label">Routes</p></div>
          <div className="stat-card"><p className="stat-number">₹20</p><p className="stat-label">Flat Fare</p></div>
        </div>

        {/* QUICK PRESETS */}
        <div>
          <p className="presets-label">⚡ Quick Routes</p>
          <div className="presets-row">
            {HARSHAVARDHAN_QUICK_ROUTES.map((p,i)=>(
              <button key={i} className="preset-chip" onClick={()=>HARSHAVARDHAN_selectPreset(p)}>{p.label}</button>
            ))}
          </div>
        </div>

        {/* RECENT SEARCHES */}
        {recent.length>0&&(
          <div className="recent-row">
            <span className="recent-lbl">🕐 Recent:</span>
            {recent.map((r,i)=>(
              <button key={i} className="recent-chip" onClick={()=>HARSHAVARDHAN_selectRecent(r)}>{r.key}</button>
            ))}
            <span className="recent-clear" onClick={()=>setRecent([])}>Clear</span>
          </div>
        )}

        {/* ROUTE SELECTOR */}
        <div className="selector-box">
          <h2 className="selector-title">🔍 {L.find}</h2>
          <div className="selector-row">
            <div className="sel-field">
              <label className="sel-label">{L.from}</label>
              <select value={from} onChange={e=>{setFrom(e.target.value);console.log("24BCI0010 Duvuru Harshavardhan - From:",e.target.value);}}>
                <option value="">Select start location</option>
                {HARSHAVARDHAN_locations.map(l=><option key={l} value={l}>{l}</option>)}
              </select>
            </div>
            <button className="swap-btn" onClick={HARSHAVARDHAN_swap} title="Swap">{L.swap}</button>
            <div className="sel-field">
              <label className="sel-label">{L.to}</label>
              <select value={to} onChange={e=>{setTo(e.target.value);console.log("24BCI0010 Duvuru Harshavardhan - To:",e.target.value);}}>
                <option value="">Select destination</option>
                {HARSHAVARDHAN_locations.map(l=><option key={l} value={l}>{l}</option>)}
              </select>
            </div>
          </div>
          <div className="filter-row">
            <span className="filter-label">Filter:</span>
            {['All','Available','Few Seats','Full'].map(f=>(
              <button key={f} className={`filter-btn${seat===f?' active':''}`} onClick={()=>setSeat(f)}>{f}</button>
            ))}
          </div>
          {from&&to&&<p style={{color:'var(--t3)',fontSize:11,marginTop:10}}>Showing: <span style={{color:'var(--gold)'}}>{from}</span> → <span style={{color:'var(--gold)'}}>{to}</span> · {filtered.length} result{filtered.length!==1?'s':''}</p>}
        </div>

        {/* TABS */}
        <div className="tabs">
          {[['search','🔍 '+L.search],['favorites','★ '+L.saved+` (${favs.length})`],['schedule','📅 '+L.schedule],['map','🗺️ '+L.map],['planner','🗺 '+L.planner],['stats','📊 '+L.stats],['emergency','🆘 '+L.emergency]].map(([id,lbl])=>(
            <button key={id} className={`tab-btn${tab===id?' active':''}`} onClick={()=>setTab(id)}>{lbl}</button>
          ))}
        </div>

        {/* SEARCH TAB */}
        {tab==='search'&&(
          searched?(
            <div>
              <div className="results-header">
                <div>
                  <p className="results-title">{from} → {to}</p>
                  <p className="results-count">{filtered.length} bus{filtered.length!==1?'es':''} found</p>
                </div>
                <div style={{display:'flex',gap:6}}>
                  <button className={`sort-btn${sortBy==='time'?' active':''}`} onClick={()=>setSortBy('time')}>⏱ Time</button>
                  <button className={`sort-btn${sortBy==='seats'?' active':''}`} onClick={()=>setSortBy('seats')}>💺 Seats</button>
                </div>
              </div>
              {filtered.length===0?(
                <div className="no-result">
                  <p className="nr-icon">😕</p>
                  <p className="nr-title">{L.nobus}</p>
                  <p className="nr-sub">Try a different seat filter or check another route</p>
                </div>
              ):(
                filtered.map(bus=>(
                  <BusCard_H key={bus.id} bus={bus} isFav={favs.includes(bus.id)} onFav={HARSHAVARDHAN_toggleFav} ratings={ratings} onRate={HARSHAVARDHAN_rate} onShare={HARSHAVARDHAN_share} toLoc={to} lang={lang}/>
                ))
              )}
            </div>
          ):(
            <div className="placeholder">
              <p className="pl-icon">🚌</p>
              <p className="pl-title">{L.selectRoute}</p>
              <p className="pl-sub">Use quick routes above or select from/to manually</p>
            </div>
          )
        )}

        {/* FAVORITES TAB */}
        {tab==='favorites'&&(
          favBuses.length===0?(
            <div className="fav-empty">
              <p style={{fontSize:40}}>☆</p>
              <p style={{marginTop:12,color:'var(--t1)',fontWeight:'bold',fontSize:15}}>No saved buses yet</p>
              <p style={{marginTop:6}}>Search a route and click ☆ Save on any bus card</p>
            </div>
          ):(
            favBuses.map(bus=>(
              <BusCard_H key={bus.id} bus={bus} isFav={true} onFav={HARSHAVARDHAN_toggleFav} ratings={ratings} onRate={HARSHAVARDHAN_rate} onShare={HARSHAVARDHAN_share} toLoc={to} lang={lang}/>
            ))
          )
        )}

        {tab==='schedule'&&<Schedule_H/>}
        {tab==='map'&&<CampusMap_H/>}
        {tab==='planner'&&<TripPlanner_H lang={lang}/>}
        {tab==='stats'&&<LiveStats_H/>}
        {tab==='emergency'&&<Emergency_H/>}

        {/* FOOTER */}
        <footer>
          <p><strong>Duvuru Harshavardhan</strong> — 24BCI0010</p>
          <p>BCSE203E · Web Programming · L1+L2+L29+L30 · VIT Vellore</p>
          <p style={{marginTop:10}}>
            <a href="portfolio.html" target="_blank">🔗 View My Portfolio →</a>
          </p>
        </footer>

      </div>
    </div>
  );
}

const HARSHAVARDHAN_24BCI0010_root=ReactDOM.createRoot(document.getElementById('root'));
HARSHAVARDHAN_24BCI0010_root.render(<App_HARSHAVARDHAN_24BCI0010/>);