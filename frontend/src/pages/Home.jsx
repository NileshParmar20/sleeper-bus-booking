import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  Bus, Calendar as CalendarIcon, MapPin, Search, 
  User, History, LogOut, ArrowLeftRight, UserCircle 
} from "lucide-react";
import { format } from "date-fns";
import { toast } from "sonner";

import { 
  Button, Card, CardContent, 
  DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, 
  DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator 
} from "../components/ui"; //

const cities = ["Ahmedabad", "Surat", "Vapi", "Mumbai"];

export function Home() {
  const navigate = useNavigate();
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState(new Date());

  const handleSearch = () => {
    if (!from || !to || !date) {
      toast.error("Please fill in all fields"); //
      return;
    }
    if (from === to) {
      toast.error("Source and destination cannot be the same"); //
      return;
    }
    // Matches the routing in App.jsx
    navigate(`/booking/1?from=${from}&to=${to}&date=${format(date, 'yyyy-MM-dd')}`);
  };

  const swapRoute = () => {
    const temp = from;
    setFrom(to);
    setTo(temp);
  };

  return (
    <div className="min-h-screen bg-background font-sans">
      {/* Navbar with Profile Dropdown */}
      <nav className="bg-card border-b border-border px-6 py-4 flex justify-between items-center sticky top-0 z-50 shadow-sm">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate("/home")}>
          <div className="bg-primary text-primary-foreground p-2 rounded-lg">
            <Bus className="w-6 h-6" />
          </div>
          <span className="text-xl font-bold text-primary tracking-tight">SleeperBus</span>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="flex items-center gap-2">
              <UserCircle className="w-6 h-6 text-primary" />
              <span className="hidden md:inline font-medium text-foreground">My Account</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>Manage Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => navigate("/profile")}>
              <User className="mr-2 h-4 w-4" /> Profile
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => navigate("/bookings")}>
              <History className="mr-2 h-4 w-4" /> My Bookings
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-destructive">
              <LogOut className="mr-2 h-4 w-4" /> Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </nav>

      {/* Hero Section */}
      <div className="bg-primary pt-20 pb-40 px-4 relative">
        <div className="max-w-4xl mx-auto text-center text-primary-foreground mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight leading-tight">
            India's No. 1 Bus Ticket Booking Site
          </h1>
          <p className="text-primary-foreground/80 text-lg">
            Find the best sleeper buses for your journey
          </p>
        </div>

        {/* Search Card with Swap Logic */}
        <div className="max-w-5xl mx-auto mt-[-80px] relative z-10">
          <Card className="p-6 border-none shadow-xl">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
              <div className="md:col-span-3 space-y-2">
                <label className="text-xs font-bold text-muted-foreground flex items-center gap-2 tracking-widest">
                  <MapPin className="w-4 h-4 text-primary" /> FROM
                </label>
                <select 
                  value={from} 
                  onChange={(e) => setFrom(e.target.value)}
                  className="w-full h-11 bg-transparent border-b-2 border-muted focus:border-primary outline-none font-semibold text-lg"
                >
                  <option value="">Select City</option>
                  {cities.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <div className="md:col-span-1 flex justify-center pb-2">
                <Button variant="outline" size="icon" onClick={swapRoute} className="rounded-full">
                  <ArrowLeftRight className="w-4 h-4 text-muted-foreground" />
                </Button>
              </div>

              <div className="md:col-span-3 space-y-2">
                <label className="text-xs font-bold text-muted-foreground flex items-center gap-2 tracking-widest">
                  <MapPin className="w-4 h-4 text-primary" /> TO
                </label>
                <select 
                  value={to} 
                  onChange={(e) => setTo(e.target.value)}
                  className="w-full h-11 bg-transparent border-b-2 border-muted focus:border-primary outline-none font-semibold text-lg"
                >
                  <option value="">Select City</option>
                  {cities.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <div className="md:col-span-3 space-y-2">
                <label className="text-xs font-bold text-muted-foreground flex items-center gap-2 tracking-widest">
                  <CalendarIcon className="w-4 h-4 text-primary" /> DATE
                </label>
                <input 
                  type="date" 
                  value={format(date, 'yyyy-MM-dd')}
                  onChange={(e) => setDate(new Date(e.target.value))}
                  className="w-full h-11 bg-transparent border-b-2 border-muted focus:border-primary outline-none font-semibold text-lg"
                />
              </div>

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
        <FeatureCard icon={<Bus />} title="40+ Premium Buses" desc="Comfortable sleeper buses with AC" />
        <FeatureCard icon={<Search />} title="AI Confirmation" desc="Smart predictions for your booking" />
        <FeatureCard icon={<User />} title="Verified Drivers" desc="Safe and reliable travel experience" />
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, desc }) {
  return (
    <Card className="text-center p-8 hover:-translate-y-1 transition-transform border-none shadow-card">
      <div className="bg-muted text-primary p-4 rounded-full w-14 h-14 mx-auto mb-6 flex items-center justify-center">
        {icon}
      </div>
      <h3 className="text-lg font-bold mb-2 text-foreground">{title}</h3>
      <p className="text-muted-foreground text-sm">{desc}</p>
    </Card>
  );
}