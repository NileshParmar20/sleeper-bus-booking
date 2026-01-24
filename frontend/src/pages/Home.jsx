import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  Bus, Calendar as CalendarIcon, MapPin, Search, 
  ArrowLeftRight, UserCircle 
} from "lucide-react";
import { format } from "date-fns";
import { toast } from "sonner";
import { Button, Card } from "../components/ui"; //

const cities = ["Ahmedabad", "Surat", "Vapi", "Mumbai"];

export function Home() {
  const navigate = useNavigate();
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState(new Date());

  const handleSearch = () => {
    if (!from || !to || !date) {
      toast.error("Please fill in all fields");
      return;
    }
    if (from === to) {
      toast.error("Source and destination cannot be the same");
      return;
    }
    // Backend Requirement: Navigates with busId 1 and query params
    navigate(`/booking/1?from=${from}&to=${to}&date=${format(date, 'yyyy-MM-dd')}`);
  };

  const swapRoute = () => {
    const temp = from;
    setFrom(to);
    setTo(temp);
  };

  return (
    <div className="min-h-screen bg-background font-sans">
      {/* Header: Deep Indigo matching Figma design */}
      <div className="bg-primary pt-20 pb-40 px-4 relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center text-primary-foreground relative z-10">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
            India's No. 1 Bus Ticket Booking Site
          </h1>
          <p className="text-lg opacity-90 font-medium">Find the best sleeper buses for your journey</p>
        </div>

        {/* Floating Search Card */}
        <div className="max-w-5xl mx-auto mt-12 relative z-20">
          <Card className="p-6 md:p-8 shadow-xl border-none">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
              
              {/* FROM */}
              <div className="md:col-span-3 space-y-2">
                <label className="text-xs font-bold text-muted-foreground flex items-center gap-2 tracking-widest uppercase">
                  <MapPin className="w-4 h-4 text-primary" /> From
                </label>
                <select 
                  value={from} 
                  onChange={(e) => setFrom(e.target.value)} 
                  className="w-full border-b-2 border-muted py-2 focus:border-primary outline-none font-semibold text-lg bg-transparent transition-colors"
                >
                  <option value="">Select City</option>
                  {cities.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              {/* Swap */}
              <div className="md:col-span-1 flex justify-center pb-2">
                <Button variant="ghost" size="icon" onClick={swapRoute} className="rounded-full hover:bg-muted">
                  <ArrowLeftRight className="w-5 h-5 text-muted-foreground" />
                </Button>
              </div>

              {/* TO */}
              <div className="md:col-span-3 space-y-2">
                <label className="text-xs font-bold text-muted-foreground flex items-center gap-2 tracking-widest uppercase">
                  <MapPin className="w-4 h-4 text-primary" /> To
                </label>
                <select 
                  value={to} 
                  onChange={(e) => setTo(e.target.value)} 
                  className="w-full border-b-2 border-muted py-2 focus:border-primary outline-none font-semibold text-lg bg-transparent transition-colors"
                >
                  <option value="">Select City</option>
                  {cities.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              {/* DATE */}
              <div className="md:col-span-3 space-y-2">
                <label className="text-xs font-bold text-muted-foreground flex items-center gap-2 tracking-widest uppercase">
                  <CalendarIcon className="w-4 h-4 text-primary" /> Date
                </label>
                <input 
                  type="date" 
                  value={format(date, 'yyyy-MM-dd')} 
                  onChange={(e) => setDate(new Date(e.target.value))} 
                  className="w-full border-b-2 border-muted py-2 focus:border-primary outline-none font-semibold text-lg bg-transparent"
                />
              </div>

              {/* SEARCH */}
              <div className="md:col-span-2">
                <Button onClick={handleSearch} className="w-full h-14 text-lg font-bold shadow-lg">
                  SEARCH
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Feature Section */}
      <div className="max-w-6xl mx-auto px-4 py-24 grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { icon: <Bus />, title: "40+ Premium Buses", desc: "AC Sleeper Comfort" },
          { icon: <Search />, title: "AI Confirmation", desc: "Smart Seat Predictions" },
          { icon: <UserCircle />, title: "Verified Drivers", desc: "Safe Journey Always" }
        ].map((feature, i) => (
          <Card key={i} className="text-center p-8 border-none shadow-sm hover:shadow-md transition-shadow">
            <div className="bg-muted text-primary p-4 rounded-full w-14 h-14 mx-auto mb-6 flex items-center justify-center">
              {feature.icon}
            </div>
            <h3 className="font-bold text-xl mb-2">{feature.title}</h3>
            <p className="text-sm text-muted-foreground">{feature.desc}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}