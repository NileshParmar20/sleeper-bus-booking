import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Bus, Calendar as CalendarIcon, MapPin, Search, UserCircle, ArrowLeftRight } from "lucide-react";
import { format } from "date-fns";
import { toast } from "sonner";
import { Button, Card } from "../components/ui.jsx";

export function Home() {
  const navigate = useNavigate();
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState(new Date());

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header matching Figma code */}
      <div className="bg-red-600 pt-20 pb-40 px-4 relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center text-white relative z-10">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">India's No. 1 Bus Ticket Booking Site</h1>
          <p className="text-red-100 text-lg opacity-90 font-medium">Find the best sleeper buses for your journey</p>
        </div>

        {/* Floating Search Card */}
        <div className="max-w-5xl mx-auto mt-12">
          <Card className="p-4 md:p-8 relative z-20">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 flex items-center gap-2 tracking-widest"><MapPin className="w-4 h-4 text-red-600" /> FROM</label>
                <select value={from} onChange={(e) => setFrom(e.target.value)} className="w-full border-b-2 border-gray-100 py-2 focus:border-red-600 outline-none font-semibold text-lg bg-transparent">
                  <option value="">Select City</option>
                  <option value="Ahmedabad">Ahmedabad</option>
                  <option value="Surat">Surat</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 flex items-center gap-2 tracking-widest"><MapPin className="w-4 h-4 text-red-600" /> TO</label>
                <select value={to} onChange={(e) => setTo(e.target.value)} className="w-full border-b-2 border-gray-100 py-2 focus:border-red-600 outline-none font-semibold text-lg bg-transparent">
                  <option value="">Select City</option>
                  <option value="Mumbai">Mumbai</option>
                  <option value="Vapi">Vapi</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 flex items-center gap-2 tracking-widest"><CalendarIcon className="w-4 h-4 text-red-600" /> DATE</label>
                <input type="date" value={format(date, 'yyyy-MM-dd')} onChange={(e) => setDate(new Date(e.target.value))} className="w-full border-b-2 border-gray-100 py-2 focus:border-red-600 outline-none font-semibold text-lg" />
              </div>

              <Button onClick={() => navigate(`/booking/1?from=${from}&to=${to}&date=${format(date, 'yyyy-MM-dd')}`)} className="w-full py-8 text-lg font-bold">
                <Search className="w-6 h-6" /> SEARCH
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}