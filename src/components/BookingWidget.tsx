import { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight, CheckCircle2, Calendar as CalendarIcon, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const TIME_SLOTS = Array.from({ length: 37 }, (_, i) => {
  const totalMinutes = i * 15;
  const hour = Math.floor(totalMinutes / 60) + 9;
  const minute = totalMinutes % 60;
  return `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
});

const TIMEZONES = [
  { id: 'America/New_York', name: 'Eastern Time (US)' },
  { id: 'America/Chicago', name: 'Central Time (US)' },
  { id: 'America/Denver', name: 'Mountain Time (US)' },
  { id: 'America/Los_Angeles', name: 'Pacific Time (US)' },
  { id: 'Europe/London', name: 'London Time (UK)' },
  { id: 'Australia/Sydney', name: 'Sydney Time (AUS)' },
];

export default function BookingWidget() {
  const [hasStarted, setHasStarted] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [timezone, setTimezone] = useState(TIMEZONES[0].name);

  const daysInMonth = useMemo(() => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();
    return { firstDay, totalDays };
  }, [currentMonth]);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const handleDayClick = (dayStr: string) => {
    const clickedDate = new Date(dayStr);
    if (clickedDate < today) return;
    setSelectedDate(clickedDate);
  };

  const nextMonth = () => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  const prevMonth = () => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));

  if (!hasStarted) {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-navy border border-gold/20 rounded-lg p-8 md:p-16 flex flex-col items-center text-center shadow-2xl"
      >
        <CalendarIcon className="w-12 h-12 text-gold mb-4" />
        <h3 className="font-display text-3xl md:text-4xl text-white font-light mb-4 text-shadow">Book Your Session</h3>
        <p className="text-cream-dim max-w-md mx-auto mb-8 leading-relaxed">
          Click below to securely access our live calendar and select a date and time that works best for you.
        </p>
        <button 
          onClick={() => setHasStarted(true)}
          className="bg-gold text-obsidian px-8 py-4 rounded font-semibold text-sm uppercase tracking-widest hover:bg-gold-light transition-all flex items-center gap-2 group"
        >
          Select Date & Time
          <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </motion.div>
    );
  }

  if (isConfirmed) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-navy border border-gold rounded-lg p-16 flex flex-col items-center text-center shadow-2xl"
      >
        <CheckCircle2 className="w-16 h-16 text-gold mb-6" />
        <h3 className="font-display text-3xl text-white font-light mb-4">Meeting Confirmed</h3>
        <p className="text-cream-dim text-lg leading-relaxed">
          Your discovery call is scheduled for <br />
          <strong className="text-white">
            {selectedDate?.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} at {selectedTime} ({timezone})
          </strong>.
          <br />A calendar invite has been sent to your email.
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-navy border border-gold/30 rounded-lg overflow-hidden shadow-2xl"
    >
      <div className="bg-white/5 p-5 border-b border-white/10 text-center font-display text-xl font-medium tracking-wide">
        Book your appointment
      </div>

      <div className="flex flex-col md:flex-row h-full">
        {/* Calendar Column */}
        <div className="flex-1 p-6 md:p-8">
          <div className="flex justify-between items-center mb-8">
            <button onClick={prevMonth} className="p-2 text-muted hover:text-white transition-colors bg-white/5 rounded-lg border border-transparent hover:border-white/10">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="text-lg font-medium tracking-widest uppercase">
              {currentMonth.toLocaleString('en-US', { month: 'long', year: 'numeric' })}
            </div>
            <button onClick={nextMonth} className="p-2 text-muted hover:text-white transition-colors bg-white/5 rounded-lg border border-transparent hover:border-white/10">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1 mb-4">
            {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(day => (
              <div key={day} className="text-center text-xs text-muted font-bold uppercase pb-3 tracking-widest">
                {day}
              </div>
            ))}
            {Array.from({ length: daysInMonth.firstDay }).map((_, i) => (
              <div key={`empty-${i}`} />
            ))}
            {Array.from({ length: daysInMonth.totalDays }).map((_, i) => {
              const day = i + 1;
              const dateObj = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
              const isPast = dateObj < today;
              const dateStr = dateObj.toDateString();
              const isSelected = selectedDate?.toDateString() === dateStr;
              const isToday = dateStr === new Date().toDateString();

              return (
                <button
                  key={day}
                  disabled={isPast}
                  onClick={() => handleDayClick(dateStr)}
                  className={`
                    aspect-square flex flex-col items-center justify-center rounded transition-all relative text-sm
                    ${isSelected ? 'bg-gold text-obsidian font-bold shadow-lg shadow-gold/20' : isPast ? 'opacity-20 cursor-not-allowed line-through' : 'hover:bg-white/10 cursor-pointer'}
                    ${isToday && !isSelected ? 'text-gold' : ''}
                  `}
                >
                  {day}
                  {isToday && <div className={`absolute bottom-1 w-1 h-1 rounded-full ${isSelected ? 'bg-obsidian' : 'bg-gold'}`} />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Times Column */}
        <div className="w-full md:w-80 border-t md:border-t-0 md:border-l border-white/10 flex flex-col bg-obsidian/40 backdrop-blur-sm">
          <div className="p-4 bg-black/20 border-b border-white/5 flex items-center gap-2">
            <Globe className="w-4 h-4 text-gold" />
            <select 
              className="bg-transparent text-sm text-cream focus:outline-none w-full"
              value={timezone}
              onChange={(e) => setTimezone(e.target.value)}
            >
              {TIMEZONES.map(tz => <option key={tz.id} value={tz.name} className="bg-obsidian">{tz.name}</option>)}
            </select>
          </div>
          
          <div className="flex-1 overflow-y-auto max-h-[300px] md:max-h-[380px] p-4 custom-scrollbar">
            <div className="grid grid-cols-2 md:grid-cols-1 gap-2">
              {TIME_SLOTS.map(time => (
                <button
                  key={time}
                  onClick={() => setSelectedTime(time)}
                  className={`
                    py-3 rounded text-sm font-mono transition-all border
                    ${selectedTime === time ? 'bg-gold text-obsidian border-gold font-bold' : 'bg-transparent border-white/10 hover:border-gold/50 text-cream-dim hover:bg-white/5'}
                  `}
                >
                  {time}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-black/40 p-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 text-sm text-cream-dim">
          {!selectedDate || !selectedTime ? (
            <span className="opacity-60 italic">Select a date and time for your meeting.</span>
          ) : (
            <>
              <CheckCircle2 className="w-5 h-5 text-green-500" />
              <span>
                Meeting on <strong className="text-white">{selectedDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}</strong> at <strong className="text-white">{selectedTime}</strong>
              </span>
            </>
          )}
        </div>
        <button
          disabled={!selectedDate || !selectedTime}
          onClick={() => setIsConfirmed(true)}
          className="bg-gold text-obsidian px-8 py-3 rounded font-bold text-sm uppercase tracking-wide disabled:opacity-30 disabled:cursor-not-allowed hover:bg-gold-light transition-all shadow-xl w-full md:w-auto"
        >
          Continue
        </button>
      </div>
    </motion.div>
  );
}
