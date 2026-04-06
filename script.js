// 24BCI0010 - Duvuru Harshavardhan - BCSE203E - WEB PROGRAMMING

const HARSHAVARDHAN_24BCI0010_buses = [
  {id:1,busNo:"VIT-01",route:"Main Gate → Men's Hostel",stops:["Main Gate","Men's Hostel"],timings:["8:00 AM","10:00 AM","12:00 PM","2:00 PM","5:00 PM","8:00 PM"],seats:"Available",location:"Near Main Gate",fare:20},
  {id:2,busNo:"VIT-02",route:"Main Gate → Men's Hostel",stops:["Main Gate","Men's Hostel"],timings:["9:00 AM","11:00 AM","1:00 PM","3:00 PM","6:00 PM"],seats:"Few Seats",location:"Near Security Gate",fare:20},
  {id:3,busNo:"VIT-03",route:"Main Gate → Men's Hostel",stops:["Main Gate","Men's Hostel"],timings:["8:30 AM","12:30 PM","4:30 PM"],seats:"Full",location:"Near Main Gate",fare:20},
  {id:4,busNo:"VIT-04",route:"Men's Hostel → Main Gate",stops:["Men's Hostel","Main Gate"],timings:["8:30 AM","11:00 AM","1:00 PM","4:00 PM","6:30 PM","8:30 PM"],seats:"Few Seats",location:"Near Foodys",fare:20},
  {id:5,busNo:"VIT-05",route:"Men's Hostel → Main Gate",stops:["Men's Hostel","Main Gate"],timings:["9:30 AM","12:00 PM","3:30 PM","7:00 PM"],seats:"Available",location:"Near Men's Hostel",fare:20},
  {id:6,busNo:"VIT-06",route:"Men's Hostel → Main Gate",stops:["Men's Hostel","Main Gate"],timings:["8:00 AM","1:00 PM","5:00 PM"],seats:"Full",location:"Near Foodys",fare:20},
  {id:7,busNo:"VIT-07",route:"Men's Hostel → SJT → PRP → TT → Architecture Block",stops:["Men's Hostel","SJT","PRP","TT","Architecture Block"],timings:["8:15 AM","10:15 AM","12:15 PM","3:00 PM","6:00 PM","8:00 PM"],seats:"Full",location:"Near SJT",fare:20},
  {id:8,busNo:"VIT-08",route:"Men's Hostel → SJT → PRP → TT → Architecture Block",stops:["Men's Hostel","SJT","PRP","TT","Architecture Block"],timings:["9:15 AM","11:15 AM","2:00 PM","5:00 PM","7:00 PM"],seats:"Few Seats",location:"Near PRP",fare:20},
  {id:9,busNo:"VIT-09",route:"Men's Hostel → SJT → PRP → TT → Architecture Block",stops:["Men's Hostel","SJT","PRP","TT","Architecture Block"],timings:["8:45 AM","1:15 PM","4:15 PM"],seats:"Available",location:"Near TT",fare:20},
  {id:10,busNo:"VIT-10",route:"Architecture Block → TT → PRP → SJT → Men's Hostel",stops:["Architecture Block","TT","PRP","SJT","Men's Hostel"],timings:["9:00 AM","11:00 AM","1:30 PM","4:30 PM","7:30 PM"],seats:"Available",location:"Near Architecture Block",fare:20},
  {id:11,busNo:"VIT-11",route:"Architecture Block → TT → PRP → SJT → Men's Hostel",stops:["Architecture Block","TT","PRP","SJT","Men's Hostel"],timings:["8:30 AM","12:30 PM","5:30 PM","8:30 PM"],seats:"Few Seats",location:"Near SJT",fare:20},
  {id:12,busNo:"VIT-12",route:"Main Gate → Ladies Hostel → GDN → CDMM → MB",stops:["Main Gate","Ladies Hostel","GDN","CDMM","MB"],timings:["8:10 AM","11:30 AM","2:30 PM","5:30 PM","8:00 PM"],seats:"Available",location:"Near GDN",fare:20},
  {id:13,busNo:"VIT-13",route:"Main Gate → Ladies Hostel → GDN → CDMM → MB",stops:["Main Gate","Ladies Hostel","GDN","CDMM","MB"],timings:["9:10 AM","12:30 PM","3:30 PM","6:30 PM"],seats:"Few Seats",location:"Near Main Gate",fare:20},
  {id:14,busNo:"VIT-14",route:"Main Gate → Ladies Hostel → GDN → CDMM → MB",stops:["Main Gate","Ladies Hostel","GDN","CDMM","MB"],timings:["8:40 AM","1:30 PM","4:30 PM"],seats:"Full",location:"Near CDMM",fare:20},
  {id:15,busNo:"VIT-15",route:"Ladies Hostel → Main Gate",stops:["Ladies Hostel","GDN","CDMM","MB","Main Gate"],timings:["8:05 AM","11:00 AM","2:00 PM","5:00 PM","8:30 PM"],seats:"Available",location:"Near Ladies Hostel",fare:20},
  {id:16,busNo:"VIT-16",route:"Ladies Hostel → Main Gate",stops:["Ladies Hostel","GDN","CDMM","MB","Main Gate"],timings:["9:05 AM","12:00 PM","3:00 PM","6:00 PM"],seats:"Few Seats",location:"Near GDN",fare:20},
  {id:17,busNo:"VIT-17",route:"Ladies Hostel → Main Gate",stops:["Ladies Hostel","GDN","CDMM","MB","Main Gate"],timings:["8:35 AM","1:00 PM","5:30 PM"],seats:"Full",location:"Near CDMM",fare:20},
  {id:18,busNo:"VIT-18",route:"Ladies Hostel → TT → SJT → PRP → Architecture Block",stops:["Ladies Hostel","TT","SJT","PRP","Architecture Block"],timings:["8:20 AM","10:20 AM","1:20 PM","4:20 PM","7:20 PM"],seats:"Few Seats",location:"Near Ladies Hostel",fare:20},
  {id:19,busNo:"VIT-19",route:"Ladies Hostel → TT → SJT → PRP → Architecture Block",stops:["Ladies Hostel","TT","SJT","PRP","Architecture Block"],timings:["9:20 AM","11:20 AM","2:20 PM","5:20 PM","8:20 PM"],seats:"Available",location:"Near TT",fare:20},
  {id:20,busNo:"VIT-20",route:"Ladies Hostel → TT → SJT → PRP → Architecture Block",stops:["Ladies Hostel","TT","SJT","PRP","Architecture Block"],timings:["8:50 AM","12:50 PM","4:50 PM"],seats:"Full",location:"Near SJT",fare:20},
  {id:21,busNo:"VIT-21",route:"Architecture Block → PRP → SJT → Ladies Hostel",stops:["Architecture Block","PRP","SJT","Ladies Hostel"],timings:["9:30 AM","11:30 AM","2:30 PM","5:30 PM","8:00 PM"],seats:"Available",location:"Near Architecture Block",fare:20},
  {id:22,busNo:"VIT-22",route:"Architecture Block → PRP → SJT → Ladies Hostel",stops:["Architecture Block","PRP","SJT","Ladies Hostel"],timings:["8:30 AM","12:30 PM","4:30 PM","7:30 PM"],seats:"Few Seats",location:"Near PRP",fare:20},
  {id:23,busNo:"VIT-23",route:"SJT → Main Gate",stops:["SJT","PRP","TT","Main Gate"],timings:["9:00 AM","11:00 AM","1:00 PM","4:00 PM","6:00 PM","8:00 PM"],seats:"Available",location:"Near SJT",fare:20},
  {id:24,busNo:"VIT-24",route:"SJT → Main Gate",stops:["SJT","PRP","TT","Main Gate"],timings:["8:30 AM","12:00 PM","3:00 PM","7:00 PM"],seats:"Few Seats",location:"Near PRP",fare:20},
  {id:25,busNo:"VIT-25",route:"Main Gate → SJT",stops:["Main Gate","TT","PRP","SJT"],timings:["8:00 AM","10:00 AM","12:00 PM","2:00 PM","4:00 PM","6:00 PM"],seats:"Available",location:"Near Main Gate",fare:20},
  {id:26,busNo:"VIT-26",route:"Main Gate → SJT",stops:["Main Gate","TT","PRP","SJT"],timings:["9:00 AM","11:00 AM","1:00 PM","3:00 PM","5:00 PM","7:00 PM"],seats:"Few Seats",location:"Near TT",fare:20},
  {id:27,busNo:"VIT-27",route:"Main Gate → SJT",stops:["Main Gate","TT","PRP","SJT"],timings:["8:30 AM","12:30 PM","4:30 PM","8:30 PM"],seats:"Full",location:"Near Main Gate",fare:20},
  {id:28,busNo:"VIT-28",route:"MB → CDMM → GDN → Main Gate",stops:["MB","CDMM","GDN","Main Gate"],timings:["9:00 AM","11:00 AM","1:00 PM","3:00 PM","5:00 PM","7:00 PM"],seats:"Available",location:"Near MB",fare:20},
  {id:29,busNo:"VIT-29",route:"MB → CDMM → GDN → Main Gate",stops:["MB","CDMM","GDN","Main Gate"],timings:["8:00 AM","12:00 PM","4:00 PM","8:00 PM"],seats:"Few Seats",location:"Near CDMM",fare:20},
  {id:30,busNo:"VIT-30",route:"Men's Hostel → Ladies Hostel",stops:["Men's Hostel","Main Gate","Ladies Hostel"],timings:["8:00 AM","10:00 AM","12:00 PM","2:00 PM","4:00 PM","6:00 PM","8:00 PM"],seats:"Available",location:"Near Main Gate",fare:20},
  {id:31,busNo:"VIT-31",route:"Men's Hostel → Ladies Hostel",stops:["Men's Hostel","Main Gate","Ladies Hostel"],timings:["9:00 AM","11:00 AM","1:00 PM","3:00 PM","5:00 PM","7:00 PM"],seats:"Few Seats",location:"Near Men's Hostel",fare:20},
  {id:32,busNo:"VIT-32",route:"Ladies Hostel → Men's Hostel",stops:["Ladies Hostel","Main Gate","Men's Hostel"],timings:["8:05 AM","10:05 AM","12:05 PM","2:05 PM","4:05 PM","6:05 PM","8:05 PM"],seats:"Available",location:"Near Ladies Hostel",fare:20},
  {id:33,busNo:"VIT-33",route:"Ladies Hostel → Men's Hostel",stops:["Ladies Hostel","Main Gate","Men's Hostel"],timings:["9:05 AM","11:05 AM","1:05 PM","3:05 PM","5:05 PM","7:05 PM"],seats:"Few Seats",location:"Near Main Gate",fare:20},
];

const HARSHAVARDHAN_locations=["Main Gate","Men's Hostel","Ladies Hostel","SJT","PRP","TT","Architecture Block","GDN","CDMM","MB"];

const HARSHAVARDHAN_QUICK_ROUTES=[
  {label:"Hostel → SJT",from:"Men's Hostel",to:"SJT"},
  {label:"Gate → Hostel",from:"Main Gate",to:"Men's Hostel"},
  {label:"SJT → Gate",from:"SJT",to:"Main Gate"},
  {label:"Ladies → SJT",from:"Ladies Hostel",to:"SJT"},
  {label:"Hostel → TT",from:"Men's Hostel",to:"TT"},
  {label:"Gate → MB",from:"Main Gate",to:"MB"},
  {label:"Hostel → Arch",from:"Men's Hostel",to:"Architecture Block"},
  {label:"Gate → PRP",from:"Main Gate",to:"PRP"},
];

const HARSHAVARDHAN_ANNOUNCEMENTS=[
  "Shuttle services may be delayed during exam week. Plan accordingly.",
  "New intercampus route: Men's Hostel ↔ Ladies Hostel now operational.",
  "Peak hours 8-9 AM, 12-1 PM, 5-6 PM — arrive at stop 5 minutes early.",
  "All shuttles operate 8:00 AM to 8:30 PM on working days only.",
  "Fare is flat Rs.20 anywhere on campus — exact change appreciated.",
  "Report bus issues to VIT Transport Office: 0416-220-2020.",
];

const HARSHAVARDHAN_EMERGENCY=[
  {name:"VIT Transport Office",number:"0416-220-2020",sub:"Bus issues & complaints",icon:"🚌"},
  {name:"VIT Security",number:"0416-220-2000",sub:"24x7 campus security",icon:"🛡️"},
  {name:"VIT Medical Centre",number:"0416-220-2345",sub:"On-campus hospital",icon:"🏥"},
  {name:"Student Affairs",number:"0416-220-2100",sub:"Academic & student support",icon:"🎓"},
  {name:"VIT Helpline",number:"1800-425-8468",sub:"Toll free helpline",icon:"☎️"},
  {name:"Women's Helpline",number:"1091",sub:"National helpline",icon:"👩"},
];

const HARSHAVARDHAN_WALK_TIMES={
  "Main Gate":"2 min walk","Men's Hostel":"3 min walk","Ladies Hostel":"4 min walk",
  "SJT":"2 min walk","PRP":"3 min walk","TT":"4 min walk",
  "Architecture Block":"5 min walk","GDN":"3 min walk","CDMM":"4 min walk","MB":"5 min walk"
};

const HARSHAVARDHAN_WEATHER={temp:"28°C",condition:"Partly Cloudy",humidity:"72%",wind:"12 km/h",icon:"⛅"};

const HARSHAVARDHAN_LANG={
  en:{title:"VIT Shuttle Tracker",find:"Find Your Bus",from:"FROM",to:"TO",swap:"⇄",search:"Search",saved:"Saved",schedule:"Schedule",map:"Map",planner:"Planner",stats:"Stats",emergency:"Emergency",nobus:"No buses found",selectRoute:"Select your route above",available:"Available",few:"Few Seats",full:"Full",next:"Next Bus",loc:"Current Location",timings:"Timings",stops:"Stops",walk:"Walk to Stop",crowd:"Crowd Level",save:"Save",share:"Share",rate:"Rate"},
  te:{title:"VIT షటిల్ ట్రాకర్",find:"మీ బస్సు వెతకండి",from:"నుండి",to:"వరకు",swap:"⇄",search:"వెతుకు",saved:"సేవ్",schedule:"షెడ్యూల్",map:"మ్యాప్",planner:"ప్లానర్",stats:"స్టాట్స్",emergency:"అత్యవసరం",nobus:"బస్సులు లేవు",selectRoute:"పైన రూట్ ఎంచుకోండి",available:"అందుబాటులో",few:"కొన్ని సీట్లు",full:"నిండిపోయింది",next:"తదుపరి బస్సు",loc:"ప్రస్తుత స్థానం",timings:"సమయాలు",stops:"స్టాప్లు",walk:"నడక సమయం",crowd:"జనసాంద్రత",save:"సేవ్",share:"షేర్",rate:"రేటింగ్"}
};

function HARSHAVARDHAN_toMins(t){
  const p=t.split(' ');const hm=p[0].split(':').map(Number);
  let h=hm[0];const m=hm[1];
  if(p[1]==='PM'&&h!==12)h+=12;
  if(p[1]==='AM'&&h===12)h=0;
  return h*60+m;
}

function HARSHAVARDHAN_getNext(timings){
  const now=new Date();const cur=now.getHours()*60+now.getMinutes();
  for(const t of timings){
    const bm=HARSHAVARDHAN_toMins(t);
    if(bm>cur){
      const d=bm-cur;const h=Math.floor(d/60);const m=d%60;
      console.log("24BCI0010 Duvuru Harshavardhan - Next bus:",h>0?`${h}h ${m}m`:`${m} min`);
      return h>0?`${h}h ${m}m`:`${m} min`;
    }
  }
  return "No more buses";
}

function HARSHAVARDHAN_getCrowd(seats){
  if(seats==="Available")return{pct:28,color:"#27ae60",text:"Low"};
  if(seats==="Few Seats")return{pct:68,color:"#e67e22",text:"Moderate"};
  return{pct:100,color:"#c0392b",text:"High"};
}

function HARSHAVARDHAN_getArrival(loc,stop){
  const D={
    "Near Main Gate":{"Main Gate":1,"Men's Hostel":8,"SJT":6,"PRP":7,"TT":8,"Architecture Block":9,"Ladies Hostel":3,"GDN":4,"CDMM":5,"MB":6},
    "Near Men's Hostel":{"Men's Hostel":1,"Main Gate":8,"SJT":5,"PRP":6,"TT":7,"Architecture Block":8,"Ladies Hostel":10,"GDN":9,"CDMM":9,"MB":9},
    "Near SJT":{"SJT":1,"PRP":2,"TT":3,"Architecture Block":4,"Men's Hostel":5,"Main Gate":6,"Ladies Hostel":8,"GDN":7,"CDMM":8,"MB":9},
    "Near PRP":{"PRP":1,"SJT":2,"TT":2,"Architecture Block":3,"Men's Hostel":6,"Main Gate":7,"Ladies Hostel":9,"GDN":8,"CDMM":8,"MB":9},
    "Near TT":{"TT":1,"PRP":2,"SJT":3,"Architecture Block":2,"Men's Hostel":7,"Main Gate":8,"Ladies Hostel":10,"GDN":9,"CDMM":9,"MB":9},
    "Near Architecture Block":{"Architecture Block":1,"TT":2,"PRP":3,"SJT":4,"Men's Hostel":8,"Main Gate":9,"Ladies Hostel":11,"GDN":10,"CDMM":10,"MB":10},
    "Near Ladies Hostel":{"Ladies Hostel":1,"Main Gate":3,"GDN":4,"CDMM":5,"MB":6,"Men's Hostel":11,"SJT":8,"PRP":9,"TT":10,"Architecture Block":11},
    "Near GDN":{"GDN":1,"Ladies Hostel":4,"CDMM":2,"MB":3,"Main Gate":5,"Men's Hostel":12,"SJT":9,"PRP":10,"TT":11,"Architecture Block":12},
    "Near CDMM":{"CDMM":1,"GDN":2,"MB":2,"Ladies Hostel":5,"Main Gate":6,"Men's Hostel":13,"SJT":10,"PRP":11,"TT":12,"Architecture Block":13},
    "Near MB":{"MB":1,"CDMM":2,"GDN":3,"Ladies Hostel":6,"Main Gate":7,"Men's Hostel":14,"SJT":11,"PRP":12,"TT":13,"Architecture Block":14},
    "Near Foodys":{"Men's Hostel":2,"Main Gate":6,"SJT":6,"PRP":7,"TT":8,"Architecture Block":9,"Ladies Hostel":9,"GDN":8,"CDMM":9,"MB":10},
    "Near Security Gate":{"Main Gate":1,"Men's Hostel":9,"Ladies Hostel":4,"SJT":7,"PRP":8,"TT":9,"Architecture Block":10,"GDN":5,"CDMM":6,"MB":7},
  };
  const dm=D[loc];if(!dm)return"~5 min";
  const m=dm[stop];return m?`~${m} min`:"~8 min";
}

function HARSHAVARDHAN_isPeak(){
  const h=new Date().getHours();
  return(h>=8&&h<9)||(h>=12&&h<13)||(h>=17&&h<18);
}

function HARSHAVARDHAN_24BCI0010_filter(from,to,seat){
  let r=HARSHAVARDHAN_24BCI0010_buses.filter(b=>b.stops.includes(from)&&b.stops.includes(to));
  if(seat!=='All')r=r.filter(b=>b.seats===seat);
  console.log("24BCI0010 Duvuru Harshavardhan - Filtered:",r.length,"buses for",from,"→",to);
  return r;
}

function HARSHAVARDHAN_24BCI0010_sort(buses,by){
  if(by==='time')return[...buses].sort((a,b)=>HARSHAVARDHAN_toMins(a.timings[0])-HARSHAVARDHAN_toMins(b.timings[0]));
  if(by==='seats'){const O={'Available':0,'Few Seats':1,'Full':2};return[...buses].sort((a,b)=>O[a.seats]-O[b.seats]);}
  return buses;
}

function HARSHAVARDHAN_planTrip(stops){
  if(stops.length<2)return[];
  const steps=[];
  for(let i=0;i<stops.length-1;i++){
    const buses=HARSHAVARDHAN_24BCI0010_buses.filter(b=>b.stops.includes(stops[i])&&b.stops.includes(stops[i+1]));
    steps.push({from:stops[i],to:stops[i+1],bus:buses[0]||null,count:buses.length});
  }
  console.log("24BCI0010 Duvuru Harshavardhan - Trip plan:",stops.join(" → "));
  return steps;
}