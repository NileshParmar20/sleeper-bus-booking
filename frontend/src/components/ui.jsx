import * as React from "react";

/**
 * UTILITY: cn (Class Name Merger)
 * Defined here to prevent circular dependency errors with external utils.
 */
export function cn(...inputs) {
  return inputs.filter(Boolean).join(" ");
}

// ============================================
// 1. BUTTON (Matches Figma: 44px height, 10px radius)
// ============================================
export const Button = React.forwardRef(({ className, variant = "default", ...props }, ref) => {
  const variants = {
    // Primary Indigo matching Figma
    default: "bg-primary text-primary-foreground shadow-sm hover:opacity-90",
    destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
    outline: "border border-input bg-background hover:bg-muted hover:text-accent-foreground",
    secondary: "bg-secondary text-secondary-foreground hover:opacity-90",
    ghost: "hover:bg-muted hover:text-primary",
  };

  return (
    <button
      ref={ref}
      className={cn(
        "inline-flex items-center justify-center rounded-lg text-sm font-semibold transition-all focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 h-[44px] px-6 active:scale-[0.98]",
        variants[variant],
        className
      )}
      {...props}
    />
  );
});

// ============================================
// 2. CARD (Matches Figma: White surface, 10px radius)
// ============================================
export const Card = ({ className, ...props }) => (
  <div className={cn("rounded-lg border bg-card text-card-foreground shadow-sm", className)} {...props} />
);

export const CardHeader = ({ className, ...props }) => (
  <div className={cn("flex flex-col space-y-1.5 p-6", className)} {...props} />
);

export const CardTitle = ({ className, ...props }) => (
  <h3 className={cn("text-lg font-bold leading-none tracking-tight", className)} {...props} />
);

export const CardContent = ({ className, ...props }) => (
  <div className={cn("p-6 pt-0", className)} {...props} />
);

// ============================================
// 3. INPUT & LABEL (Matches Figma: 44px height)
// ============================================
export const Input = React.forwardRef(({ className, type, ...props }, ref) => (
  <input
    type={type}
    className={cn(
      "flex h-[44px] w-full rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
      className
    )}
    ref={ref}
    {...props}
  />
));

export const Label = ({ className, ...props }) => (
  <label className={cn("text-sm font-semibold leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70", className)} {...props} />
);

// ============================================
// 4. BADGE (Used in Seat Selection/Booking)
// ============================================
export const Badge = ({ className, variant = "default", ...props }) => {
  const variants = {
    default: "bg-primary text-primary-foreground",
    secondary: "bg-secondary text-secondary-foreground",
    outline: "border border-border text-foreground"
  };
  return (
    <div className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider", variants[variant], className)} {...props} />
  );
};

// ============================================
// 5. TABS (Used for Lower/Upper Deck Selection)
// ============================================
export const Tabs = ({ children, defaultValue, onValueChange, className }) => {
  const [value, setValue] = React.useState(defaultValue);
  const handleValueChange = (val) => {
    setValue(val);
    if (onValueChange) onValueChange(val);
  };
  return (
    <div className={cn("w-full", className)}>
      {React.Children.map(children, (child) => {
        if (React.isValidElement(child)) {
          return React.cloneElement(child, { activeValue: value, onValueChange: handleValueChange });
        }
        return child;
      })}
    </div>
  );
};

export const TabsList = ({ children, activeValue, onValueChange, className }) => (
  <div className={cn("inline-flex h-11 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground", className)}>
    {React.Children.map(children, (child) => {
      if (React.isValidElement(child)) {
        return React.cloneElement(child, { activeValue, onValueChange });
      }
      return child;
    })}
  </div>
);

export const TabsTrigger = ({ value, activeValue, onValueChange, children, className }) => (
  <button
    onClick={() => onValueChange && onValueChange(value)}
    className={cn(
      "inline-flex items-center justify-center whitespace-nowrap rounded-md px-4 py-1.5 text-sm font-bold transition-all",
      activeValue === value ? "bg-background text-primary shadow-sm" : "hover:text-foreground",
      className
    )}
  >
    {children}
  </button>
);

// ============================================
// 6. DROPDOWN MENU (For Profile Navbar)
// ============================================
export const DropdownMenu = ({ children }) => {
  const [open, setOpen] = React.useState(false);
  const containerRef = React.useRef(null);

  React.useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative inline-block text-left" ref={containerRef}>
      {React.Children.map(children, (child) =>
        React.isValidElement(child) ? React.cloneElement(child, { open, setOpen }) : child
      )}
    </div>
  );
};

export const DropdownMenuTrigger = ({ children, setOpen }) => (
  <div onClick={() => setOpen((prev) => !prev)} className="cursor-pointer">
    {children}
  </div>
);

export const DropdownMenuContent = ({ children, open, setOpen, align = "end" }) => {
  if (!open) return null;
  const alignment = align === "end" ? "right-0" : "left-0";
  return (
    <div className={cn("absolute mt-2 w-56 rounded-lg bg-card border border-border shadow-lg z-50 py-1", alignment)}>
      {React.Children.map(children, child => 
        React.isValidElement(child) ? React.cloneElement(child, { setOpen }) : child
      )}
    </div>
  );
};

export const DropdownMenuItem = ({ children, className, onClick, setOpen }) => (
  <div
    className={cn("px-4 py-2 text-sm text-foreground hover:bg-muted cursor-pointer transition-colors flex items-center gap-2", className)}
    onClick={() => { onClick?.(); setOpen?.(false); }}
  >
    {children}
  </div>
);

export const DropdownMenuLabel = ({ children }) => (
  <div className="px-4 py-2 text-xs font-bold text-muted-foreground uppercase tracking-widest">{children}</div>
);

export const DropdownMenuSeparator = () => <div className="h-px bg-border my-1" />;