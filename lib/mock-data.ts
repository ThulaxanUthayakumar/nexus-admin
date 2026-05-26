import type { User, Metrics, Activity } from "@/types";

export const MOCK_USERS: User[] = [
  { id:"1", name:"Aria Chen",    email:"aria@acme.io",     role:"Admin",   plan:"Enterprise", status:"Active",   avatar:"AC", color:"#6C63FF", createdAt:"2024-01-15" },
  { id:"2", name:"Marcus Webb",  email:"m.webb@nova.co",   role:"Manager", plan:"Pro",        status:"Active",   avatar:"MW", color:"#00D9B0", createdAt:"2024-02-20" },
  { id:"3", name:"Sofia Ramos",  email:"sofia@peak.dev",   role:"Editor",  plan:"Starter",    status:"Inactive", avatar:"SR", color:"#FF6B6B", createdAt:"2024-03-10" },
  { id:"4", name:"Liam Park",    email:"liam@orbit.ai",    role:"Viewer",  plan:"Pro",        status:"Active",   avatar:"LP", color:"#FFBB33", createdAt:"2024-04-05" },
  { id:"5", name:"Nadia Okafor", email:"n.okafor@flux.io", role:"Admin",   plan:"Enterprise", status:"Active",   avatar:"NO", color:"#38BDF8", createdAt:"2024-05-12" },
  { id:"6", name:"Ethan Cole",   email:"ethan@sync.dev",   role:"Manager", plan:"Pro",        status:"Active",   avatar:"EC", color:"#22C55E", createdAt:"2024-06-01" },
  { id:"7", name:"Priya Singh",  email:"priya@loop.io",    role:"Editor",  plan:"Starter",    status:"Active",   avatar:"PS", color:"#F472B6", createdAt:"2024-07-18" },
  { id:"8", name:"James Osei",   email:"james@base.ai",    role:"Viewer",  plan:"Starter",    status:"Inactive", avatar:"JO", color:"#A78BFA", createdAt:"2024-08-22" },
];

export const MOCK_METRICS: Metrics = {
  mrr: 90000,
  users: 740,
  churn: 3.2,
  uptime: 99.97,
  revenueByMonth: [28,34,29,45,41,57,52,68,63,78,72,90],
  churnByMonth:   [4,5,3,6,4,3,5,4,3,5,4,3],
  usersByMonth:   [310,340,390,420,460,510,480,550,600,640,680,740],
};

export const MOCK_ACTIVITY: Activity[] = [
  { id:"1", icon:"shield", label:"New admin role assigned",  sub:"Sofia Ramos → Editor",  time:"2m ago",  color:"#6C63FF" },
  { id:"2", icon:"chart",  label:"MRR milestone reached",    sub:"$90k monthly revenue",  time:"1h ago",  color:"#00D9B0" },
  { id:"3", icon:"user",   label:"New user registered",      sub:"liam@orbit.ai",         time:"3h ago",  color:"#FFBB33" },
  { id:"4", icon:"alert",  label:"High CPU usage alert",     sub:"Server cluster #3",     time:"5h ago",  color:"#FF6B6B" },
  { id:"5", icon:"check",  label:"Deployment successful",    sub:"v2.4.1 → production",   time:"8h ago",  color:"#22C55E" },
];

export const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
