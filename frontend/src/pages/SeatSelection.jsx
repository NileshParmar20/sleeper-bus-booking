import { useState, useEffect } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import api from "../api/axios";
// Updated import to point to the consolidated ui.jsx file
import { Button, Card, CardContent, Badge, Tabs, TabsList, TabsTrigger } from "../components/ui.jsx";
import { Bus, ArrowLeft, Loader2 } from "lucide-react";
import { toast } from "sonner";

// Use the cn utility exported from your ui.jsx
import { cn } from "../components/ui";

export function SeatSelection() {
  const navigate = useNavigate();
  const { busId } = useParams();
  const [searchParams] = useSearchParams();
  
  const [seats, setSeats] = useState([]);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [activeTab, setActiveTab] = useState("lower");
  const [isLoading, setIsLoading] = useState(true);

  const journeyDate = searchParams.get("date");

  useEffect(() => {
    fetchBusLayout();
  }, [busId, journeyDate]);

  const fetchBusLayout = async () => {
    try {
      const { data } = await api.get(`/bus/layout?busId=${busId}&date=${journeyDate}`);
      setSeats(data);
    } catch (err) {
      toast.error("Failed to load bus layout");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSeatClick = (seat) => {
    if (!seat.isAvailable) return;
    
    setSelectedSeats(prev => 
      prev.find(s => s.id === seat.id) 
        ? prev.filter(s => s.id !== seat.id) 
        : [...prev, seat]
    );
  };

  if (isLoading) return (
    <div className="flex h-screen items-center justify-center bg-background">
      <Loader2 className="animate-spin text-primary w-8 h-8" />
    </div>
  );

  const lowerDeck = seats.filter(s => s.deck === 'Lower');
  const upperDeck = seats.filter(s => s.deck === 'Upper');

  return (
    <div className="min-h-screen bg-background pb-24 font-sans text-foreground">
      <header className="bg-card border-b p-4 flex items-center gap-4 sticky top-0 z-50 shadow-sm">
        <button onClick={() => navigate(-1)} className="hover:text-primary transition-colors">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div>
          <h1 className="font-bold text-lg">Select Seats</h1>
          <p className="text-xs text-muted-foreground">
            {searchParams.get("from")} to {searchParams.get("to")} • {journeyDate}
          </p>
        </div>
      </header>

      <main className="max-w-md mx-auto p-4 mt-4">
        <div className="flex bg-muted rounded-lg p-1 mb-6">
          <button 
            className={cn(
              "flex-1 py-2 rounded-md font-medium transition-all text-sm",
              activeTab === 'lower' ? 'bg-background shadow text-primary' : 'text-muted-foreground hover:text-foreground'
            )}
            onClick={() => setActiveTab('lower')}
          >Lower Deck</button>
          <button 
            className={cn(
              "flex-1 py-2 rounded-md font-medium transition-all text-sm",
              activeTab === 'upper' ? 'bg-background shadow text-primary' : 'text-muted-foreground hover:text-foreground'
            )}
            onClick={() => setActiveTab('upper')}
          >Upper Deck</button>
        </div>

        <Card className="border border-border shadow-card overflow-hidden">
          <CardContent className="p-6">
            <div className="flex justify-end mb-8 opacity-20">
              <div className="w-10 h-10 border-2 border-foreground rounded-sm flex items-center justify-center">
                <div className="w-6 h-1 bg-foreground rotate-45" />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-6">
              {(activeTab === 'lower' ? lowerDeck : upperDeck).map((seat) => (
                <button
                  key={seat.id}
                  disabled={!seat.isAvailable}
                  onClick={() => handleSeatClick(seat)}
                  className={cn(
                    "relative h-16 border rounded-lg transition-all flex items-center justify-center font-bold text-xs",
                    !seat.isAvailable ? "bg-muted border-border text-muted-foreground cursor-not-allowed" : 
                    selectedSeats.find(s => s.id === seat.id) ? "bg-primary border-primary text-primary-foreground shadow-lg" : "bg-card border-border hover:border-primary text-foreground"
                  )}
                >
                  {seat.seat_number}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>

      {selectedSeats.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-card border-t p-4 shadow-2xl z-50">
          <div className="max-w-md mx-auto flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">{selectedSeats.length} Seats Selected</p>
              <div className="flex gap-1 mt-1">
                {selectedSeats.map(s => (
                  <Badge key={s.id} variant="secondary" className="text-[10px]">{s.seat_number}</Badge>
                ))}
              </div>
            </div>
            <Button 
              className="px-8 h-12 font-bold"
              onClick={() => navigate('/summary', { 
                state: { selectedSeats, busId, from: searchParams.get("from"), to: searchParams.get("to"), date: journeyDate } 
              })}
            >
              Confirm Seats
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}