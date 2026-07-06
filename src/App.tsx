import { useState, useEffect, type ReactNode, createContext, useContext, useCallback } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  LayoutDashboard,
  ShoppingBag,
  Package,
  Users,
  BarChart3,
  Printer,
  Truck,
  Tag,
  Settings,
  Menu,
  X,
  Bell,
  Search,
  Plus,
  ChevronDown,
  ChevronRight,
  MoreVertical,
  Eye,
  Edit3,
  Trash2,
  ArrowUpRight,
  ArrowDownRight,
  TrendingUp,
  ShoppingCart,
  DollarSign,
  AlertCircle,
  CheckCircle,
  Clock,
  ArrowLeft,
  LogOut,
  User,
  ChevronLeft,
  FileText,
  Download,
  Filter,
  Calendar,
  MapPin,
  Phone,
  Mail,
  Star,
  PackageCheck,
  TruckIcon,
  XCircle,
  RefreshCw,
  Send,
  Copy,
  ExternalLink,
  History,
  Activity,
  CreditCard,
  Wallet,
  Banknote,
  Percent,
  Gift,
  Award,
  Target,
  PieChartIcon,
  TrendingDown,
  AlertTriangle,
  Info,
  Check,
  Minus,
  Sparkles,
  Crown,
  Building2,
  Zap,
  CreditCardIcon,
  Receipt,
  Box,
  BarChart2,
  LineChart,
  PieChart,
  Layers,
  Hash,
  DollarSignIcon,
  TagIcon,
  PercentIcon,
  ClockIcon,
  CalendarDays,
  ArrowRight,
  EyeIcon,
  LayoutGrid,
  List,
  Sliders,
  MoreHorizontal,
  MessageSquare,
  Heart,
  Share2,
  Globe,
  Instagram,
  Facebook,
  MailIcon,
  PhoneIcon,
} from 'lucide-react';
import {
  LineChart as RechartsLineChart,
  Line,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  AreaChart,
  Area,
  BarChart,
  Bar,
  ComposedChart,
  Scatter,
} from 'recharts';
import { cn, formatCurrency, formatDate, formatDateTime, getStatusColor, exportToCSV } from './lib/utils';
import { AuthProvider, useAuth } from './lib/store';
import { supabase } from './lib/supabase';
import {
  demoProducts,
  demoCustomers,
  demoOrders,
  orderStatusOptions,
  paymentStatusOptions,
  courierOptions,
  categories,
  districts,
  salesByDay,
  salesByMonth,
  topProductsThisMonth,
  deliveryPerformance,
} from './lib/demo-data';

// Animation utilities
const fadeIn = 'animate-fade-in';
const slideIn = 'animate-slide-in';

// ============================================
// UI COMPONENTS
// ============================================

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'success';
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
  disabled?: boolean;
  loading?: boolean;
  icon?: typeof LayoutDashboard;
  iconPosition?: 'left' | 'right';
  [key: string]: unknown;
}

function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  loading = false,
  icon: Icon,
  iconPosition = 'left',
  ...props
}: ButtonProps) {
  const baseClasses = 'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

  const variantClasses = {
    primary: 'bg-emerald-600 text-white hover:bg-emerald-700 focus:ring-emerald-500 shadow-sm hover:shadow-md',
    secondary: 'bg-slate-100 text-slate-700 hover:bg-slate-200 focus:ring-slate-500',
    outline: 'border-2 border-slate-300 text-slate-700 hover:bg-slate-50 focus:ring-slate-500 hover:border-slate-400',
    ghost: 'text-slate-600 hover:bg-slate-100 focus:ring-slate-500',
    danger: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500 shadow-sm',
    success: 'bg-emerald-500 text-white hover:bg-emerald-600 focus:ring-emerald-500 shadow-sm',
  };

  const sizeClasses = {
    xs: 'px-2 py-1 text-xs gap-1',
    sm: 'px-3 py-1.5 text-sm gap-1.5',
    md: 'px-4 py-2 text-sm gap-2',
    lg: 'px-5 py-2.5 text-base gap-2',
  };

  return (
    <button
      className={cn(baseClasses, variantClasses[variant], sizeClasses[size], className)}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <RefreshCw className="w-4 h-4 animate-spin" />
      ) : Icon && iconPosition === 'left' ? (
        <Icon className={cn('w-4 h-4', size === 'xs' && 'w-3 h-3')} />
      ) : null}
      {children}
      {Icon && iconPosition === 'right' && <Icon className="w-4 h-4" />}
    </button>
  );
}

function Input({
  className = '',
  label,
  error,
  icon: Icon,
  ...props
}: {
  className?: string;
  label?: string;
  error?: string;
  icon?: typeof LayoutDashboard;
  [key: string]: unknown;
}) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-slate-700 mb-1.5">
          {label}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        )}
        <input
          className={cn(
            'w-full px-3 py-2.5 border rounded-lg text-slate-900 placeholder-slate-400',
            'focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500',
            'transition-all duration-200',
            error ? 'border-red-300 bg-red-50' : 'border-slate-300 hover:border-slate-400',
            Icon && 'pl-10',
            className
          )}
          {...props}
        />
      </div>
      {error && (
        <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
          <AlertCircle className="w-3 h-3" />
          {error}
        </p>
      )}
    </div>
  );
}

function Select({
  className = '',
  label,
  children,
  ...props
}: {
  className?: string;
  label?: string;
  children: ReactNode;
  [key: string]: unknown;
}) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-slate-700 mb-1.5">
          {label}
        </label>
      )}
      <select
        className={cn(
          'w-full px-3 py-2.5 border border-slate-300 rounded-lg text-slate-900 bg-white',
          'focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500',
          'transition-colors duration-200 hover:border-slate-400',
          className
        )}
        {...props}
      >
        {children}
      </select>
    </div>
  );
}

function Textarea({
  className = '',
  label,
  ...props
}: {
  className?: string;
  label?: string;
  [key: string]: unknown;
}) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-slate-700 mb-1.5">
          {label}
        </label>
      )}
      <textarea
        className={cn(
          'w-full px-3 py-2.5 border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 resize-none',
          'focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500',
          'transition-colors duration-200 hover:border-slate-400',
          className
        )}
        {...props}
      />
    </div>
  );
}

function Badge({
  children,
  variant = 'default',
  size = 'sm',
  dot = false,
}: {
  children: ReactNode;
  variant?: string;
  size?: 'xs' | 'sm' | 'md';
  dot?: boolean;
}) {
  const sizeClasses = {
    xs: 'px-2 py-0.5 text-xs',
    sm: 'px-2.5 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
  };

  return (
    <span className={cn(
      'inline-flex items-center gap-1 rounded-full font-medium border',
      getStatusColor(variant),
      sizeClasses[size]
    )}>
      {dot && <span className="w-1.5 h-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
}

function Card({
  children,
  className = '',
  hover = false,
}: {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}) {
  return (
    <div className={cn(
      'bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden',
      hover && 'hover:shadow-md hover:border-slate-300 transition-all duration-200',
      className
    )}>
      {children}
    </div>
  );
}

function Modal({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  size = 'md',
  footer,
}: {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  footer?: ReactNode;
}) {
  if (!isOpen) return null;

  const sizeClasses = {
    sm: 'max-w-sm',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
    full: 'max-w-6xl',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />
      <div className={cn(
        'relative bg-white rounded-2xl shadow-2xl w-full max-h-[90vh] overflow-hidden animate-slide-in',
        sizeClasses[size]
      )}>
        <div className="flex items-start justify-between px-6 py-5 border-b border-slate-200 bg-slate-50/50">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
            {subtitle && (
              <p className="text-sm text-slate-500 mt-0.5">{subtitle}</p>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-2 -m-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
          {children}
        </div>
        {footer && (
          <div className="px-6 py-4 border-t border-slate-200 bg-slate-50/50 flex justify-end gap-3">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

function EmptyState({
  icon: Icon,
  title,
  description,
  action,
}: {
  icon: typeof LayoutDashboard;
  title: string;
  description: string;
  action?: { label: string; onClick: () => void };
}) {
  return (
    <div className="text-center py-12 px-4">
      <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto mb-4">
        <Icon className="w-8 h-8 text-slate-400" />
      </div>
      <h3 className="text-lg font-medium text-slate-900">{title}</h3>
      <p className="text-slate-500 mt-1 max-w-sm mx-auto">{description}</p>
      {action && (
        <Button variant="primary" className="mt-4" onClick={action.onClick}>
          {action.label}
        </Button>
      )}
    </div>
  );
}

function Toast({
  message,
  type = 'success',
  onClose,
}: {
  message: string;
  type?: 'success' | 'error' | 'warning' | 'info';
  onClose: () => void;
}) {
  useEffect(() => {
    const timer = setTimeout(onClose, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const iconMap = {
    success: CheckCircle,
    error: AlertCircle,
    warning: AlertTriangle,
    info: Info,
  };

  const colorMap = {
    success: 'bg-emerald-50 border-emerald-200 text-emerald-800',
    error: 'bg-red-50 border-red-200 text-red-800',
    warning: 'bg-amber-50 border-amber-200 text-amber-800',
    info: 'bg-blue-50 border-blue-200 text-blue-800',
  };

  const Icon = iconMap[type];

  return (
    <div className={cn(
      'fixed bottom-4 right-4 z-[100] flex items-center gap-3 px-4 py-3 rounded-lg border shadow-lg animate-slide-in',
      colorMap[type]
    )}>
      <Icon className="w-5 h-5 flex-shrink-0" />
      <p className="text-sm font-medium">{message}</p>
      <button onClick={onClose} className="p-1 hover:opacity-70">
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}

// Toast Context
const ToastContext = createContext<{ showToast: (message: string, type?: 'success' | 'error' | 'warning' | 'info') => void } | null>(null);

function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'warning' | 'info' } | null>(null);

  const showToast = useCallback((message: string, type: 'success' | 'error' | 'warning' | 'info' = 'success') => {
    setToast({ message, type });
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </ToastContext.Provider>
  );
}

function useToast() {
  const context = useContext(ToastContext);
  if (!context) throw new Error('useToast must be used within ToastProvider');
  return context;
}

// ============================================
// DASHBOARD METRIC CARD
// ============================================

function MetricCard({
  title,
  value,
  subtitle,
  trend,
  trendUp = true,
  icon: Icon,
  bgColor,
  iconColor,
  onClick,
  highlight = false,
}: {
  title: string;
  value: string;
  subtitle?: string;
  trend?: string;
  trendUp?: boolean;
  icon: typeof LayoutDashboard;
  bgColor: string;
  iconColor: string;
  onClick?: () => void;
  highlight?: boolean;
}) {
  return (
    <Card
      className={cn('p-4 sm:p-5', onClick && 'cursor-pointer', highlight && 'ring-2 ring-emerald-500 ring-offset-2')}
      hover={!!onClick}
      onClick={onClick}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <p className="text-xs sm:text-sm font-medium text-slate-500 truncate">{title}</p>
          <p className="mt-1 text-xl sm:text-2xl font-bold text-slate-900 truncate">{value}</p>
          {subtitle && (
            <p className="mt-0.5 text-xs text-slate-400 truncate">{subtitle}</p>
          )}
          {trend && (
            <div className="mt-1.5 flex items-center gap-1 flex-wrap">
              <span className={cn(
                'inline-flex items-center gap-0.5 text-xs font-semibold px-1.5 py-0.5 rounded-full',
                trendUp ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
              )}>
                {trendUp ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {trend}
              </span>
              <span className="text-xs text-slate-400 hidden sm:inline">vs last week</span>
            </div>
          )}
        </div>
        <div className={cn('p-2 sm:p-3 rounded-xl flex-shrink-0', bgColor)}>
          <Icon className={cn('w-4 h-4 sm:w-5 sm:h-5', iconColor)} />
        </div>
      </div>
    </Card>
  );
}

// ============================================
// STAT CARD
// ============================================

function StatCard({
  label,
  value,
  change,
  icon: Icon,
  color = 'emerald',
}: {
  label: string;
  value: string | number;
  change?: { value: number; positive: boolean };
  icon?: typeof LayoutDashboard;
  color?: 'emerald' | 'blue' | 'amber' | 'red' | 'purple' | 'cyan';
}) {
  const colorClasses = {
    emerald: 'bg-emerald-100 text-emerald-600',
    blue: 'bg-blue-100 text-blue-600',
    amber: 'bg-amber-100 text-amber-600',
    red: 'bg-red-100 text-red-600',
    purple: 'bg-purple-100 text-purple-600',
    cyan: 'bg-cyan-100 text-cyan-600',
  };

  return (
    <Card className="p-3 sm:p-4">
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="text-xs text-slate-500 truncate">{label}</p>
          <p className="mt-0.5 text-lg sm:text-xl font-bold text-slate-900">{value}</p>
          {change && (
            <div className={cn(
              'mt-0.5 text-xs font-medium flex items-center gap-0.5',
              change.positive ? 'text-emerald-600' : 'text-red-600'
            )}>
              {change.positive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
              {change.value}%
            </div>
          )}
        </div>
        {Icon && (
          <div className={cn('p-2 sm:p-3 rounded-xl flex-shrink-0', colorClasses[color])}>
            <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
        )}
      </div>
    </Card>
  );
}

// ============================================
// ACTIVITY ITEM
// ============================================

function ActivityItem({
  icon: Icon,
  title,
  description,
  time,
  color = 'emerald',
}: {
  icon: typeof LayoutDashboard;
  title: string;
  description?: string;
  time: string;
  color?: 'emerald' | 'blue' | 'amber' | 'red' | 'purple';
}) {
  const colorClasses = {
    emerald: 'bg-emerald-100 text-emerald-600',
    blue: 'bg-blue-100 text-blue-600',
    amber: 'bg-amber-100 text-amber-600',
    red: 'bg-red-100 text-red-600',
    purple: 'bg-purple-100 text-purple-600',
  };

  return (
    <div className="flex items-start gap-3">
      <div className={cn('w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0', colorClasses[color])}>
        <Icon className="w-4 h-4" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-slate-900">{title}</p>
        {description && <p className="text-xs text-slate-500 truncate">{description}</p>}
      </div>
      <span className="text-xs text-slate-400 whitespace-nowrap">{time}</span>
    </div>
  );
}

// ============================================
// SIDEBAR
// ============================================

interface NavItem {
  id: string;
  label: string;
  icon: typeof LayoutDashboard;
  badge?: string | number;
  divider?: boolean;
}

function Sidebar({
  isOpen,
  onClose,
  currentView,
  setCurrentView,
}: {
  isOpen: boolean;
  onClose: () => void;
  currentView: string;
  setCurrentView: (v: string) => void;
}) {
  const navItems: NavItem[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'orders', label: 'Orders', icon: ShoppingBag, badge: 12 },
    { id: 'products', label: 'Products', icon: Package },
    { id: 'customers', label: 'Customers', icon: Users, divider: true },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'inventory', label: 'Inventory', icon: Box, badge: 3 },
    { id: 'reports', label: 'Reports', icon: FileText, divider: true },
    { id: 'print', label: 'Print Documents', icon: Printer },
    { id: 'courier', label: 'Courier Export', icon: Truck },
    { id: 'discounts', label: 'Discounts', icon: Tag, divider: true },
    { id: 'team', label: 'Team', icon: Users },
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'help', label: 'Help & Support', icon: MessageSquare },
  ];

  const handleNavClick = (id: string) => {
    setCurrentView(id);
    onClose();
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden animate-fade-in"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside className={cn(
        'fixed top-0 left-0 z-50 h-full w-72 bg-white border-r border-slate-200 transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:z-auto flex flex-col',
        isOpen ? 'translate-x-0' : '-translate-x-full'
      )}>
        {/* Logo */}
        <div className="p-5 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/30">
              <ShoppingBag className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <h1 className="font-bold text-slate-900 text-lg tracking-tight">OrderFlow BD</h1>
              <p className="text-xs text-slate-500 truncate">Order Management System</p>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 lg:hidden"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-2 space-y-0.5 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = currentView === item.id;
            return (
              <div key={item.id}>
                {item.divider && (
                  <div className="h-px bg-slate-100 my-3 mx-1" />
                )}
                <button
                  onClick={() => handleNavClick(item.id)}
                  className={cn(
                    'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 group',
                    isActive
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
                  )}
                >
                  <span className={cn(
                    'flex items-center justify-center w-8 h-8 rounded-lg flex-shrink-0 transition-all duration-150',
                    isActive
                      ? 'bg-emerald-100 text-emerald-600'
                      : 'text-slate-400 group-hover:text-slate-600'
                  )}>
                    <item.icon className="w-4 h-4" />
                  </span>
                  <span className="flex-1 text-left">{item.label}</span>
                  {item.badge && (
                    <span className={cn(
                      'min-w-[22px] h-5 px-1.5 flex items-center justify-center rounded-full text-xs font-semibold',
                      isActive
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-slate-100 text-slate-500'
                    )}>
                      {item.badge}
                    </span>
                  )}
                </button>
              </div>
            );
          })}
        </nav>

        {/* Stats Summary */}
        <div className="p-4 border-t border-slate-100">
          <div className="grid grid-cols-2 gap-2 text-center">
            <div className="p-3 bg-slate-50 rounded-lg">
              <p className="text-lg font-bold text-slate-900">14</p>
              <p className="text-xs text-slate-500">Total Orders</p>
            </div>
            <div className="p-3 bg-emerald-50 rounded-lg">
              <p className="text-lg font-bold text-emerald-600">৳45.2K</p>
              <p className="text-xs text-slate-500">This Week</p>
            </div>
          </div>
        </div>

        {/* Upgrade Card */}
        <div className="p-3">
          <div className="rounded-xl bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-600 p-4 text-white shadow-lg">
            <div className="flex items-center gap-2 mb-2">
              <Crown className="w-5 h-5" />
              <span className="font-semibold">Upgrade to Pro</span>
            </div>
            <p className="text-sm text-emerald-100 mb-3 leading-relaxed">
              Get unlimited orders, advanced reports, priority support, and more features.
            </p>
            <button className="w-full py-2 bg-white text-emerald-600 rounded-lg font-semibold text-sm hover:bg-emerald-50 transition-colors shadow-sm">
              Upgrade Now
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}

// ============================================
// TOPBAR
// ============================================

function Topbar({
  onMenuClick,
  onNewOrder,
  shopName,
}: {
  onMenuClick: () => void;
  onNewOrder: () => void;
  shopName?: string;
}) {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const notifications = [
    { id: 1, title: 'New order received', description: 'Order #OFBD-10032 from Sadia Islam', time: '5 min ago', unread: true, type: 'order' },
    { id: 2, title: 'Delivery completed', description: 'Order #OFBD-10028 delivered successfully', time: '1 hour ago', unread: true, type: 'delivery' },
    { id: 3, title: 'Low stock alert', description: 'Kids Frock has only 8 items left', time: '3 hours ago', unread: false, type: 'alert' },
    { id: 4, title: 'Payment received', description: 'Advance payment for order #OFBD-10031', time: '5 hours ago', unread: false, type: 'payment' },
  ];

  return (
    <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-lg border-b border-slate-200 px-4 py-3 lg:px-6">
      <div className="flex items-center gap-4">
        {/* Mobile menu button */}
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Shop name - desktop */}
        <div className="hidden lg:flex items-center gap-2 text-sm">
          <Building2 className="w-4 h-4 text-slate-400" />
          <span className="font-medium text-slate-700">{shopName || 'Demo Shop'}</span>
          <Badge variant="active" size="xs">Pro</Badge>
        </div>

        {/* Search */}
        <div className="flex-1 max-w-xl">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search orders, customers, products..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 focus:bg-white transition-all"
            />
            <kbd className="absolute right-3 top-1/2 -translate-y-1/2 hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-xs text-slate-400 bg-slate-100 border border-slate-200">
              <span>Ctrl</span>K
            </kbd>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Button variant="primary" size="sm" onClick={onNewOrder} className="shadow-sm">
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">New Order</span>
          </Button>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white"></span>
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden z-50 animate-slide-in">
                <div className="px-4 py-3 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
                  <h3 className="font-semibold text-slate-900">Notifications</h3>
                  <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-medium">2 new</span>
                </div>
                <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
                  {notifications.map((n) => (
                    <button key={n.id} className="w-full px-4 py-3 hover:bg-slate-50 text-left transition-colors">
                      <div className="flex items-start gap-3">
                        <div className={cn(
                          'w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0',
                          n.type === 'order' ? 'bg-blue-100' :
                          n.type === 'delivery' ? 'bg-emerald-100' :
                          n.type === 'alert' ? 'bg-amber-100' : 'bg-purple-100'
                        )}>
                          {n.type === 'order' ? <ShoppingBag className="w-4 h-4 text-blue-600" /> :
                           n.type === 'delivery' ? <Truck className="w-4 h-4 text-emerald-600" /> :
                           n.type === 'alert' ? <AlertTriangle className="w-4 h-4 text-amber-600" /> :
                           <DollarSign className="w-4 h-4 text-purple-600" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-slate-900">{n.title}</p>
                          <p className="text-xs text-slate-500 mt-0.5 truncate">{n.description}</p>
                          <p className="text-xs text-slate-400 mt-1">{n.time}</p>
                        </div>
                        {n.unread && <div className="w-2 h-2 rounded-full bg-emerald-500 flex-shrink-0" />}
                      </div>
                    </button>
                  ))}
                </div>
                <div className="px-4 py-2 border-t border-slate-100 bg-slate-50/50">
                  <button className="w-full text-center text-sm text-emerald-600 hover:text-emerald-700 font-medium">
                    View all notifications
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* User menu */}
          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-2 p-1.5 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white font-semibold text-sm shadow-sm">
                D
              </div>
              <ChevronDown className="w-4 h-4 text-slate-400 hidden sm:block" />
            </button>

            {showUserMenu && (
              <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-slate-200 py-1 z-50 animate-slide-in">
                <div className="px-4 py-3 border-b border-slate-100">
                  <p className="font-medium text-slate-900">Demo Shop</p>
                  <p className="text-xs text-slate-500">demo@orderflow.bd</p>
                </div>
                <div className="py-1">
                  <button className="w-full px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-3 transition-colors">
                    <User className="w-4 h-4 text-slate-400" />
                    Profile
                  </button>
                  <button className="w-full px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-3 transition-colors">
                    <Settings className="w-4 h-4 text-slate-400" />
                    Settings
                  </button>
                  <button className="w-full px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-3 transition-colors">
                    <CreditCard className="w-4 h-4 text-slate-400" />
                    Billing
                  </button>
                </div>
                <div className="border-t border-slate-100 py-1">
                  <button className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-3 transition-colors">
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

// ============================================
// ORDER STATUS TIMELINE
// ============================================

function OrderTimeline({ status }: { status: string }) {
  const statuses = [
    { id: 'new', label: 'New', icon: ShoppingBag },
    { id: 'confirmed', label: 'Confirmed', icon: CheckCircle },
    { id: 'packed', label: 'Packed', icon: Package },
    { id: 'sent_to_courier', label: 'Courier', icon: Truck },
    { id: 'delivered', label: 'Delivered', icon: PackageCheck },
  ];

  const currentIndex = statuses.findIndex(s => s.id === status);

  return (
    <div className="flex items-center gap-2 w-full overflow-x-auto pb-2">
      {statuses.map((s, i) => {
        const isCompleted = i <= currentIndex && currentIndex !== statuses.length - 1;
        const isCurrent = i === currentIndex;
        const statusOption = orderStatusOptions.find(o => o.value === s.id);

        return (
          <div key={s.id} className="flex items-center flex-1 min-w-0">
            <div className="flex flex-col items-center gap-1 flex-1">
              <div className={cn(
                'w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300',
                isCompleted ? 'bg-emerald-500 text-white shadow-sm' :
                isCurrent ? 'bg-white border-2 text-slate-700' :
                'bg-slate-100 text-slate-400',
              )}
              style={isCurrent ? { borderColor: statusOption?.color || '#64748b' } : undefined}
              >
                <s.icon className="w-4 h-4" />
              </div>
              <span className={cn(
                'text-xs font-medium truncate',
                isCurrent ? 'text-slate-700' : isCompleted ? 'text-emerald-600' : 'text-slate-400'
              )}>
                {s.label}
              </span>
            </div>
            {i < statuses.length - 1 && (
              <div className={cn(
                'flex-1 h-0.5 mx-2 mt-[-16px]',
                i < currentIndex ? 'bg-emerald-500' : 'bg-slate-200'
              )} />
            )}
          </div>
        );
      })}
    </div>
  );
}

// ============================================
// DASHBOARD VIEW - ENHANCED
// ============================================

function DashboardView({ onNewOrder, onNavigate }: { onNewOrder: () => void; onNavigate: (view: string) => void }) {
  const [selectedPeriod, setSelectedPeriod] = useState('today');
  // Calculate metrics
  const totalOrders = demoOrders.filter(o => o.status !== 'cancelled').length;
  const todaysOrders = demoOrders.filter(o => o.createdAt.startsWith('2026-07-06')).length;
  const totalSales = demoOrders
    .filter(o => o.status !== 'cancelled')
    .reduce((sum, o) => {
      const subtotal = o.items.reduce((s, i) => s + i.price * i.qty, 0);
      return sum + subtotal + o.delivery - o.discount;
    }, 0);
  const pendingDelivery = demoOrders.filter(o =>
    ['confirmed', 'packed', 'sent_to_courier'].includes(o.status)
  ).length;
  const codAmount = demoOrders
    .filter(o => o.payment === 'cod' && o.status !== 'cancelled' && o.status !== 'returned')
    .reduce((sum, o) => {
      const subtotal = o.items.reduce((s, i) => s + i.price * i.qty, 0);
      return sum + subtotal + o.delivery - o.discount;
    }, 0);
  const returnedOrders = demoOrders.filter(o => o.status === 'returned').length;
  const deliveredOrders = demoOrders.filter(o => o.status === 'delivered').length;

  // Calculate profit
  const totalCost = demoOrders
    .filter(o => o.status !== 'cancelled' && o.status !== 'returned')
    .reduce((sum, o) => {
      return sum + o.items.reduce((s, i) => {
        const product = demoProducts.find(p => p.id === i.productId);
        return s + (product?.costPrice || 0) * i.qty;
      }, 0);
    }, 0);
  const profit = totalSales - totalCost;
  const profitMargin = totalSales > 0 ? ((profit / totalSales) * 100).toFixed(1) : '0';

  // Chart data
  const orderStatusData = orderStatusOptions
    .filter(s => ['new', 'confirmed', 'packed', 'sent_to_courier', 'delivered', 'returned'].includes(s.value))
    .map(s => ({
      name: s.label,
      value: demoOrders.filter(o => o.status === s.value).length,
      color: s.color,
    }));

  const paymentData = paymentStatusOptions.slice(1, 5).map(s => ({
    name: s.label,
    value: demoOrders.filter(o => o.payment === s.value).length,
    color: s.color,
  }));

  // Get recent orders
  const recentOrders = [...demoOrders]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 8);

  const getCustomer = (customerId: string) => demoCustomers.find(c => c.id === customerId);
  const calculateTotal = (order: typeof demoOrders[0]) => {
    const subtotal = order.items.reduce((s, i) => s + i.price * i.qty, 0);
    return subtotal + order.delivery - order.discount;
  };

  // Low stock products
  const lowStockProducts = demoProducts.filter(p => p.stock < 10);

  // Recent activities
  const recentActivities = [
    { icon: ShoppingBag, title: 'New order received', description: 'Order #OFBD-10032 from Sadia Islam', time: '5 min ago', color: 'blue' },
    { icon: CheckCircle, title: 'Order delivered', description: 'Order #OFBD-10029 delivered to Fatima Akter', time: '1 hour ago', color: 'emerald' },
    { icon: Package, title: 'Order packed', description: 'Order #OFBD-10031 ready for courier', time: '2 hours ago', color: 'amber' },
    { icon: DollarSign, title: 'Payment received', description: '৳1,250 advance payment for #OFBD-10031', time: '3 hours ago', color: 'purple' },
    { icon: AlertTriangle, title: 'Low stock alert', description: 'Kids Frock has only 8 items left', time: '5 hours ago', color: 'red' },
  ];

  // Performance metrics
  const avgOrderValue = totalOrders > 0 ? Math.round(totalSales / totalOrders) : 0;
  const deliveryRate = totalOrders > 0 ? Math.round((deliveredOrders / totalOrders) * 100) : 0;
  const returnRate = totalOrders > 0 ? Math.round((returnedOrders / totalOrders) * 100) : 0;

  return (
    <div className="space-y-4 sm:space-y-6 pb-8">
      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">Welcome back! Here's your business overview for today.</p>
        </div>
        <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-lg text-sm">
            <Calendar className="w-4 h-4 text-slate-500" />
            <span className="text-slate-600 text-xs sm:text-sm">{formatDate(new Date())}</span>
          </div>
          <Button variant="primary" onClick={onNewOrder}>
            <Plus className="w-4 h-4" />
            <span className="hidden xs:inline sm:inline">New Order</span>
          </Button>
        </div>
      </div>

      {/* Main Metrics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
        <MetricCard
          title="Total Orders"
          value={totalOrders.toString()}
          subtitle={`${todaysOrders} today`}
          trend="+12%"
          trendUp
          icon={ShoppingCart}
          bgColor="bg-blue-100"
          iconColor="text-blue-600"
          onClick={() => onNavigate('orders')}
        />
        <MetricCard
          title="Total Sales"
          value={formatCurrency(totalSales)}
          trend="+8%"
          trendUp
          icon={DollarSign}
          bgColor="bg-emerald-100"
          iconColor="text-emerald-600"
          onClick={() => onNavigate('reports')}
          highlight
        />
        <MetricCard
          title="Gross Profit"
          value={formatCurrency(profit)}
          subtitle={`${profitMargin}% margin`}
          trend="+5%"
          trendUp
          icon={TrendingUp}
          bgColor="bg-cyan-100"
          iconColor="text-cyan-600"
        />
        <MetricCard
          title="Pending Delivery"
          value={pendingDelivery.toString()}
          subtitle="Needs attention"
          trend={pendingDelivery > 10 ? "High" : "Normal"}
          trendUp={pendingDelivery <= 10}
          icon={Clock}
          bgColor="bg-amber-100"
          iconColor="text-amber-600"
          onClick={() => onNavigate('orders')}
        />
        <MetricCard
          title="COD Amount"
          value={formatCurrency(codAmount)}
          subtitle="To be collected"
          icon={Banknote}
          bgColor="bg-orange-100"
          iconColor="text-orange-600"
        />
      </div>

      {/* Secondary Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        <StatCard label="Avg Order Value" value={formatCurrency(avgOrderValue)} change={{ value: 5, positive: true }} icon={Target} color="purple" />
        <StatCard label="Delivery Rate" value={`${deliveryRate}%`} change={{ value: 3, positive: true }} icon={PackageCheck} color="emerald" />
        <StatCard label="Return Rate" value={`${returnRate}%`} change={{ value: 1, positive: false }} icon={RefreshCw} color="red" />
        <StatCard label="New Customers" value="8" change={{ value: 15, positive: true }} icon={Users} color="blue" />
        <StatCard label="Active Products" value={demoProducts.length.toString()} icon={Package} color="cyan" />
        <StatCard label="Total Customers" value={demoCustomers.length.toString()} icon={Users} color="amber" />
      </div>

      {/* Alerts Row */}
      {lowStockProducts.length > 0 && (
        <Card className="p-4 border-amber-200 bg-gradient-to-r from-amber-50 to-orange-50">
          <div className="flex flex-wrap items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0">
              <p className="font-medium text-amber-900">Low Stock Alert</p>
              <p className="text-sm text-amber-700 mt-0.5">
                {lowStockProducts.length} products are running low: {lowStockProducts.slice(0, 3).map(p => p.name).join(', ')}
                {lowStockProducts.length > 3 && ` and ${lowStockProducts.length - 3} more`}
              </p>
            </div>
            <Button variant="outline" size="sm" onClick={() => onNavigate('products')}>View Products</Button>
          </div>
        </Card>
      )}

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        {/* Recent Orders */}
        <Card className="lg:col-span-2">
          <div className="p-5 border-b border-slate-200 flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-slate-900">Recent Orders</h2>
              <p className="text-sm text-slate-500 mt-0.5">Latest 8 orders</p>
            </div>
            <Button variant="ghost" size="sm" onClick={() => onNavigate('orders')}>
              View All
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-100">
                  <th className="text-left px-3 sm:px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Order</th>
                  <th className="text-left px-3 sm:px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Customer</th>
                  <th className="text-left px-3 sm:px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Amount</th>
                  <th className="text-left px-3 sm:px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider hidden sm:table-cell">Payment</th>
                  <th className="text-left px-3 sm:px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                  <th className="text-left px-3 sm:px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider hidden md:table-cell">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {recentOrders.map((order) => {
                  const customer = getCustomer(order.customerId);
                  return (
                    <tr key={order.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-3 sm:px-5 py-3">
                        <span className="font-semibold text-emerald-600 text-xs sm:text-sm">{order.orderNumber}</span>
                      </td>
                      <td className="px-3 sm:px-5 py-3">
                        <p className="font-medium text-slate-900 text-sm">{customer?.name}</p>
                        <p className="text-xs text-slate-500 hidden sm:block">{customer?.phone}</p>
                      </td>
                      <td className="px-3 sm:px-5 py-3 font-semibold text-slate-900 text-sm">{formatCurrency(calculateTotal(order))}</td>
                      <td className="px-3 sm:px-5 py-3 hidden sm:table-cell">
                        <Badge variant={order.payment} size="xs">
                          {paymentStatusOptions.find(p => p.value === order.payment)?.label}
                        </Badge>
                      </td>
                      <td className="px-3 sm:px-5 py-3">
                        <Badge variant={order.status} size="xs">
                          {orderStatusOptions.find(s => s.value === order.status)?.label}
                        </Badge>
                      </td>
                      <td className="px-3 sm:px-5 py-3 hidden md:table-cell">
                        <div className="flex items-center gap-0.5">
                          <button className="p-1.5 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors">
                            <Eye className="w-4 h-4" />
                          </button>
                          <button className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                            <Printer className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Order Status Chart */}
        <Card className="p-5">
          <h2 className="font-semibold text-slate-900 mb-4">Order Status</h2>
          <div className="h-40 sm:h-48">
            <ResponsiveContainer width="100%" height="100%">
              <RechartsPieChart>
                <Pie
                  data={orderStatusData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={70}
                  innerRadius={45}
                  paddingAngle={2}
                  strokeWidth={0}
                >
                  {orderStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value: number) => [value, 'Orders']}
                  contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0' }}
                />
              </RechartsPieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
            {orderStatusData.map((item) => (
              <div key={item.name} className="flex items-center gap-2 text-sm">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-slate-600 truncate">{item.name}</span>
                <span className="font-semibold text-slate-900 ml-auto">{item.value}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Second Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {/* Sales Trend */}
        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-slate-900">Sales Trend</h2>
            <select className="text-xs bg-slate-100 rounded-lg px-2 py-1 border-0 text-slate-600 focus:ring-0">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
            </select>
          </div>
          <div className="h-44 sm:h-56">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesByDay}>
                <defs>
                  <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="date" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} tickFormatter={(v) => `${v/1000}k`} />
                <Tooltip
                  formatter={(value: number) => [formatCurrency(value), 'Sales']}
                  contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0' }}
                />
                <Area
                  type="monotone"
                  dataKey="sales"
                  stroke="#10b981"
                  strokeWidth={2}
                  fill="url(#salesGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 flex items-center justify-between text-sm">
            <div>
              <p className="text-slate-500">Total This Week</p>
              <p className="font-bold text-slate-900">{formatCurrency(salesByDay.reduce((s, d) => s + d.sales, 0))}</p>
            </div>
            <div className="text-right">
              <p className="text-slate-500">Orders</p>
              <p className="font-bold text-slate-900">{salesByDay.reduce((s, d) => s + d.orders, 0)}</p>
            </div>
          </div>
        </Card>

        {/* Top Products */}
        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-slate-900">Top Products</h2>
            <Button variant="ghost" size="xs" onClick={() => onNavigate('reports')}>
              View All
            </Button>
          </div>
          <div className="space-y-3">
            {topProductsThisMonth.slice(0, 5).map((product, index) => (
              <div key={product.id} className="flex items-center gap-3">
                <span className={cn(
                  'w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold',
                  index === 0 ? 'bg-amber-100 text-amber-700' :
                  index === 1 ? 'bg-slate-200 text-slate-600' :
                  index === 2 ? 'bg-orange-100 text-orange-700' :
                  'bg-slate-100 text-slate-500'
                )}>
                  {index + 1}
                </span>
                <div className="w-10 h-10 rounded-lg bg-slate-100 overflow-hidden">
                  <img
                    src={demoProducts.find(p => p.id === product.id)?.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-slate-900 text-sm truncate">{product.name}</p>
                  <p className="text-xs text-slate-500">{product.sold} sold</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-slate-900 text-sm">{formatCurrency(product.revenue)}</p>
                  <p className={cn(
                    'text-xs flex items-center justify-end gap-0.5',
                    product.growth >= 0 ? 'text-emerald-600' : 'text-red-600'
                  )}>
                    {product.growth >= 0 ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                    {Math.abs(product.growth)}%
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Recent Activity */}
        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-slate-900">Recent Activity</h2>
            <Button variant="ghost" size="xs">
              View All
            </Button>
          </div>
          <div className="space-y-4">
            {recentActivities.map((activity, i) => (
              <ActivityItem
                key={i}
                icon={activity.icon}
                title={activity.title}
                description={activity.description}
                time={activity.time}
                color={activity.color as 'emerald' | 'blue' | 'amber' | 'red' | 'purple'}
              />
            ))}
          </div>
        </Card>
      </div>

      {/* Quick Actions & Delivery Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* Quick Actions */}
        <Card className="p-5">
          <h2 className="font-semibold text-slate-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {[
              { icon: ShoppingBag, label: 'New Order', color: 'emerald', onClick: onNewOrder },
              { icon: Users, label: 'Add Customer', color: 'blue', onClick: () => onNavigate('customers') },
              { icon: Package, label: 'Add Product', color: 'purple', onClick: () => onNavigate('products') },
              { icon: Download, label: 'Export Courier', color: 'orange', onClick: () => onNavigate('courier') },
              { icon: Printer, label: 'Print Labels', color: 'rose', onClick: () => onNavigate('print') },
              { icon: BarChart3, label: 'View Reports', color: 'cyan', onClick: () => onNavigate('reports') },
            ].map((action) => (
              <button
                key={action.label}
                onClick={action.onClick}
                className={cn(
                  'flex flex-col items-center gap-2 p-4 rounded-xl transition-all duration-200 border-2 border-transparent',
                  action.color === 'emerald' ? 'bg-emerald-50 hover:bg-emerald-100 hover:border-emerald-200' :
                  action.color === 'blue' ? 'bg-blue-50 hover:bg-blue-100 hover:border-blue-200' :
                  action.color === 'purple' ? 'bg-purple-50 hover:bg-purple-100 hover:border-purple-200' :
                  action.color === 'orange' ? 'bg-orange-50 hover:bg-orange-100 hover:border-orange-200' :
                  action.color === 'rose' ? 'bg-rose-50 hover:bg-rose-100 hover:border-rose-200' :
                  'bg-cyan-50 hover:bg-cyan-100 hover:border-cyan-200'
                )}
              >
                <div className={cn(
                  'p-3 rounded-xl',
                  action.color === 'emerald' ? 'bg-emerald-100' :
                  action.color === 'blue' ? 'bg-blue-100' :
                  action.color === 'purple' ? 'bg-purple-100' :
                  action.color === 'orange' ? 'bg-orange-100' :
                  action.color === 'rose' ? 'bg-rose-100' :
                  'bg-cyan-100'
                )}>
                  <action.icon className={cn(
                    'w-5 h-5',
                    action.color === 'emerald' ? 'text-emerald-600' :
                    action.color === 'blue' ? 'text-blue-600' :
                    action.color === 'purple' ? 'text-purple-600' :
                    action.color === 'orange' ? 'text-orange-600' :
                    action.color === 'rose' ? 'text-rose-600' :
                    'text-cyan-600'
                  )} />
                </div>
                <span className="text-sm font-medium text-slate-700">{action.label}</span>
              </button>
            ))}
          </div>
        </Card>

        {/* Delivery Performance */}
        <Card className="p-5">
          <h2 className="font-semibold text-slate-900 mb-4">Delivery Performance</h2>
          <div className="h-40 sm:h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={deliveryPerformance} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
                <XAxis type="number" stroke="#64748b" fontSize={11} />
                <YAxis type="category" dataKey="name" stroke="#64748b" fontSize={11} width={80} />
                <Tooltip
                  formatter={(value: number) => [`${value}%`, 'Rate']}
                  contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0' }}
                />
                <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                  {deliveryPerformance.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
            {deliveryPerformance.map((item) => (
              <div key={item.name} className="p-2 bg-slate-50 rounded-lg">
                <div className="w-2.5 h-2.5 rounded-full mx-auto mb-1" style={{ backgroundColor: item.color }} />
                <p className="text-base sm:text-lg font-bold text-slate-900">{item.value}%</p>
                <p className="text-xs text-slate-500">{item.name}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Monthly Revenue Chart */}
      <Card className="p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="font-semibold text-slate-900">Monthly Revenue</h2>
            <p className="text-sm text-slate-500">Revenue trend over the last 6 months</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-slate-500">Total</p>
            <p className="text-xl font-bold text-emerald-600">{formatCurrency(salesByMonth.reduce((s, m) => s + m.sales, 0))}</p>
          </div>
        </div>
        <div className="h-48 sm:h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={salesByMonth}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" stroke="#64748b" fontSize={11} />
              <YAxis stroke="#64748b" fontSize={11} tickFormatter={(v) => `${v / 1000}k`} />
              <Tooltip
                formatter={(value: number) => [formatCurrency(value), 'Revenue']}
                contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0' }}
              />
              <Bar dataKey="sales" fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}

// ============================================
// ORDERS VIEW
// ============================================

function OrdersView({ onSelectOrder, onNewOrder }: { onSelectOrder: (id: string) => void; onNewOrder: () => void }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [paymentFilter, setPaymentFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('all');
  const [viewMode, setViewMode] = useState<'table' | 'cards'>('table');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const { showToast } = useToast();

  const getCustomer = (customerId: string) => demoCustomers.find(c => c.id === customerId);
  const calculateTotal = (order: typeof demoOrders[0]) => {
    const subtotal = order.items.reduce((s, i) => s + i.price * i.qty, 0);
    return subtotal + order.delivery - order.discount;
  };

  const filteredOrders = demoOrders.filter(order => {
    const customer = getCustomer(order.customerId);
    const matchesSearch =
      order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer?.phone.includes(searchQuery);
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    const matchesPayment = paymentFilter === 'all' || order.payment === paymentFilter;

    let matchesDate = true;
    if (dateFilter === 'today') {
      matchesDate = order.createdAt.startsWith('2026-07-06');
    } else if (dateFilter === 'week') {
      const orderDate = new Date(order.createdAt);
      matchesDate = orderDate >= new Date('2026-06-30');
    }

    return matchesSearch && matchesStatus && matchesPayment && matchesDate;
  });

  const paginatedOrders = filteredOrders.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);

  const handleExport = () => {
    const data = filteredOrders.map(o => {
      const customer = getCustomer(o.customerId);
      return {
        'Order ID': o.orderNumber,
        'Customer': customer?.name || '',
        'Phone': customer?.phone || '',
        'Items': o.items.map(i => `${i.qty}x ${i.name}`).join(', '),
        'Total': calculateTotal(o),
        'Payment': o.payment,
        'Status': o.status,
        'Date': formatDate(o.createdAt),
      };
    });
    exportToCSV(data, `orders-export-${new Date().toISOString().split('T')[0]}`);
    showToast('Orders exported successfully!', 'success');
  };

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Orders</h1>
          <p className="text-slate-500 mt-0.5">{filteredOrders.length} orders found</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={handleExport}>
            <Download className="w-4 h-4" />
            Export
          </Button>
          <Button variant="primary" onClick={onNewOrder}>
            <Plus className="w-4 h-4" />
            New Order
          </Button>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
        {orderStatusOptions.slice(0, 7).map(status => (
          <button
            key={status.value}
            onClick={() => setStatusFilter(statusFilter === status.value ? 'all' : status.value)}
            className={cn(
              'p-3 rounded-xl border-2 text-center transition-all',
              statusFilter === status.value
                ? 'border-emerald-500 bg-emerald-50'
                : 'border-slate-200 bg-white hover:border-slate-300'
            )}
          >
            <p className="text-2xl font-bold text-slate-900">
              {demoOrders.filter(o => o.status === status.value).length}
            </p>
            <p className="text-xs text-slate-500 mt-1">{status.label}</p>
          </button>
        ))}
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search orders, customers, phone..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            <Select
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="w-32"
            >
              <option value="all">All Time</option>
              <option value="today">Today</option>
              <option value="week">This Week</option>
            </Select>
            <Select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-36"
            >
              <option value="all">All Status</option>
              {orderStatusOptions.map(s => (
                <option key={s.value} value={s.value}>{s.label}</option>
              ))}
            </Select>
            <Select
              value={paymentFilter}
              onChange={(e) => setPaymentFilter(e.target.value)}
              className="w-36"
            >
              <option value="all">All Payment</option>
              {paymentStatusOptions.map(s => (
                <option key={s.value} value={s.value}>{s.label}</option>
              ))}
            </Select>
            <div className="flex items-center gap-1 border border-slate-200 rounded-lg p-1">
              <button
                onClick={() => setViewMode('table')}
                className={cn(
                  'p-1.5 rounded',
                  viewMode === 'table' ? 'bg-slate-100 text-slate-700' : 'text-slate-400 hover:text-slate-600'
                )}
              >
                <List className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('cards')}
                className={cn(
                  'p-1.5 rounded',
                  viewMode === 'cards' ? 'bg-slate-100 text-slate-700' : 'text-slate-400 hover:text-slate-600'
                )}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </Card>

      {/* Orders Table - Desktop */}
      {viewMode === 'table' && (
        <Card className="hidden lg:block overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/50">
                  <th className="text-left px-5 py-3.5 text-xs font-semibold text-slate-600 uppercase tracking-wider">Order</th>
                  <th className="text-left px-5 py-3.5 text-xs font-semibold text-slate-600 uppercase tracking-wider">Customer</th>
                  <th className="text-left px-5 py-3.5 text-xs font-semibold text-slate-600 uppercase tracking-wider">Items</th>
                  <th className="text-left px-5 py-3.5 text-xs font-semibold text-slate-600 uppercase tracking-wider">Amount</th>
                  <th className="text-left px-5 py-3.5 text-xs font-semibold text-slate-600 uppercase tracking-wider">Payment</th>
                  <th className="text-left px-5 py-3.5 text-xs font-semibold text-slate-600 uppercase tracking-wider">Status</th>
                  <th className="text-left px-5 py-3.5 text-xs font-semibold text-slate-600 uppercase tracking-wider">Date</th>
                  <th className="text-left px-5 py-3.5 text-xs font-semibold text-slate-600 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {paginatedOrders.map((order) => {
                  const customer = getCustomer(order.customerId);
                  return (
                    <tr key={order.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-5 py-4">
                        <button
                          onClick={() => onSelectOrder(order.id)}
                          className="font-semibold text-emerald-600 hover:text-emerald-700"
                        >
                          {order.orderNumber}
                        </button>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white text-xs font-semibold">
                            {customer?.name.charAt(0)}
                          </div>
                          <div>
                            <p className="font-medium text-slate-900">{customer?.name}</p>
                            <p className="text-xs text-slate-500">{customer?.phone}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <div className="max-w-[180px]">
                          {order.items.slice(0, 2).map((item, i) => (
                            <p key={i} className="text-sm text-slate-600 truncate">
                              {item.qty}x {item.name}
                            </p>
                          ))}
                          {order.items.length > 2 && (
                            <p className="text-xs text-slate-400">+{order.items.length - 2} more</p>
                          )}
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <span className="font-semibold text-slate-900">{formatCurrency(calculateTotal(order))}</span>
                      </td>
                      <td className="px-5 py-4">
                        <Badge variant={order.payment} size="xs">
                          {paymentStatusOptions.find(p => p.value === order.payment)?.label}
                        </Badge>
                      </td>
                      <td className="px-5 py-4">
                        <Badge variant={order.status} size="xs">
                          {orderStatusOptions.find(s => s.value === order.status)?.label}
                        </Badge>
                      </td>
                      <td className="px-5 py-4">
                        <p className="text-sm text-slate-600">{formatDate(order.createdAt)}</p>
                        <p className="text-xs text-slate-400">{formatDateTime(order.createdAt).split(',')[1]}</p>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => onSelectOrder(order.id)}
                            className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                            title="View"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="Edit"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
                            title="Print"
                          >
                            <Printer className="w-4 h-4" />
                          </button>
                          <button
                            className="p-2 text-slate-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
                            title="More"
                          >
                            <MoreVertical className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="px-5 py-4 border-t border-slate-200 flex items-center justify-between">
              <p className="text-sm text-slate-500">
                Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, filteredOrders.length)} of {filteredOrders.length} orders
              </p>
              <div className="flex items-center gap-1">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(p => p - 1)}
                >
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                  <Button
                    key={page}
                    variant={page === currentPage ? 'primary' : 'ghost'}
                    size="sm"
                    onClick={() => setCurrentPage(page)}
                    className="w-8"
                  >
                    {page}
                  </Button>
                ))}
                <Button
                  variant="outline"
                  size="sm"
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(p => p + 1)}
                >
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          )}
        </Card>
      )}

      {/* Orders Cards - Mobile / Cards View */}
      <div className={cn('space-y-4', viewMode === 'cards' && 'lg:grid lg:grid-cols-2 lg:gap-4')}>
        {paginatedOrders.map((order) => {
          const customer = getCustomer(order.customerId);
          const total = calculateTotal(order);

          return (
            <Card key={order.id} className="p-4" hover>
              <div className="flex items-start justify-between mb-3">
                <div>
                  <button
                    onClick={() => onSelectOrder(order.id)}
                    className="font-semibold text-emerald-600"
                  >
                    {order.orderNumber}
                  </button>
                  <p className="text-xs text-slate-500 mt-0.5">{formatDateTime(order.createdAt)}</p>
                </div>
                <div className="flex items-center gap-1">
                  <Badge variant={order.payment} size="xs">
                    {paymentStatusOptions.find(p => p.value === order.payment)?.label}
                  </Badge>
                  <Badge variant={order.status} size="xs">
                    {orderStatusOptions.find(s => s.value === order.status)?.label}
                  </Badge>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Customer</span>
                  <span className="font-medium text-slate-900">{customer?.name}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Phone</span>
                  <span className="text-slate-600">{customer?.phone}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Items</span>
                  <span className="text-slate-600 text-right truncate max-w-[60%]">
                    {order.items.map(i => `${i.qty}x ${i.name}`).join(', ')}
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-slate-100">
                  <span className="font-medium text-slate-700">Total</span>
                  <span className="font-bold text-lg text-slate-900">{formatCurrency(total)}</span>
                </div>
              </div>
              <div className="mt-4 flex justify-end gap-2">
                <Button variant="ghost" size="sm" onClick={() => onSelectOrder(order.id)}>
                  <Eye className="w-4 h-4" />
                  View
                </Button>
                <Button variant="ghost" size="sm">
                  <Printer className="w-4 h-4" />
                  Print
                </Button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

// ============================================
// ORDER DETAIL VIEW
// ============================================

function OrderDetailView({ orderId, onBack }: { orderId: string; onBack: () => void }) {
  const order = demoOrders.find(o => o.id === orderId);
  const customer = order ? demoCustomers.find(c => c.id === order.customerId) : null;
  const { showToast } = useToast();

  if (!order) {
    return (
      <EmptyState
        icon={AlertCircle}
        title="Order not found"
        description="The order you're looking for doesn't exist or has been deleted."
        action={{ label: 'Back to Orders', onClick: onBack }}
      />
    );
  }

  const subtotal = order.items.reduce((s, i) => s + i.price * i.qty, 0);
  const total = subtotal + order.delivery - order.discount;

  // Calculate profit
  const orderCost = order.items.reduce((s, i) => {
    const product = demoProducts.find(p => p.id === i.productId);
    return s + (product?.costPrice || 0) * i.qty;
  }, 0);
  const orderProfit = subtotal - orderCost;

  const handlePrintInvoice = () => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Invoice - ${order.orderNumber}</title>
        <style>
          body { font-family: 'Segoe UI', Arial, sans-serif; max-width: 800px; margin: 0 auto; padding: 40px; color: #1e293b; }
          .header { text-align: center; margin-bottom: 40px; border-bottom: 3px solid #10b981; padding-bottom: 20px; }
          .logo { font-size: 28px; font-weight: bold; color: #10b981; letter-spacing: -0.5px; }
          .tagline { color: #64748b; font-size: 14px; margin-top: 4px; }
          h1 { font-size: 20px; color: #334155; margin: 0; }
          .invoice-title { background: #f1f5f9; padding: 15px 20px; border-radius: 8px; margin-bottom: 30px; }
          .details { display: flex; justify-content: space-between; margin: 30px 0; gap: 40px; }
          .customer-info, .order-info { flex: 1; }
          .section-title { font-weight: 600; color: #334155; margin-bottom: 10px; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px; }
          table { width: 100%; border-collapse: collapse; margin: 25px 0; background: white; }
          th, td { border: 1px solid #e2e8f0; padding: 12px 15px; text-align: left; }
          th { background: #f8fafc; font-weight: 600; color: #475569; font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px; }
          .totals { text-align: right; margin-top: 25px; }
          .totals p { margin: 8px 0; font-size: 14px; }
          .total-row { font-size: 22px !important; font-weight: bold; color: #10b981; margin-top: 15px !important; padding-top: 15px; border-top: 2px solid #e2e8f0; }
          .footer { margin-top: 50px; text-align: center; color: #64748b; font-size: 13px; border-top: 1px solid #e2e8f0; padding-top: 20px; }
          .payment-badge { display: inline-block; padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: 600; }
          .cod { background: #fef3c7; color: #92400e; }
          .paid { background: #d1fae5; color: #065f46; }
          @media print { body { padding: 20px; } }
        </style>
      </head>
      <body>
        <div class="header">
          <div class="logo">OrderFlow BD</div>
          <div class="tagline">Order Management Made Simple</div>
        </div>
        <div class="invoice-title">
          <h1>INVOICE</h1>
        </div>
        <div class="details">
          <div class="customer-info">
            <div class="section-title">Bill To</div>
            <p style="font-weight: 600; font-size: 16px; margin: 5px 0;">${customer?.name || 'N/A'}</p>
            <p style="color: #64748b; margin: 3px 0;">${customer?.phone || ''}</p>
            <p style="color: #64748b; margin: 3px 0;">${customer?.address || ''}</p>
            <p style="color: #64748b; margin: 3px 0;">${customer?.city || ''}, ${customer?.district || ''}</p>
          </div>
          <div class="order-info">
            <div class="section-title">Invoice Details</div>
            <p><strong>Invoice No:</strong> ${order.orderNumber}</p>
            <p><strong>Date:</strong> ${formatDate(order.createdAt)}</p>
            <p><strong>Payment:</strong> <span class="payment-badge ${order.payment === 'fully_paid' ? 'paid' : 'cod'}">${order.payment.toUpperCase().replace('_', ' ')}</span></p>
            ${order.trackingCode ? `<p><strong>Tracking:</strong> ${order.trackingCode}</p>` : ''}
          </div>
        </div>
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th style="width: 60px;">Qty</th>
              <th style="width: 100px;">Price</th>
              <th style="width: 100px;">Total</th>
            </tr>
          </thead>
          <tbody>
            ${order.items.map(item => `
              <tr>
                <td style="font-weight: 500;">${item.name}</td>
                <td style="text-align: center;">${item.qty}</td>
                <td>${formatCurrency(item.price)}</td>
                <td style="font-weight: 600;">${formatCurrency(item.price * item.qty)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
        <div class="totals">
          <p>Subtotal: <strong>${formatCurrency(subtotal)}</strong></p>
          <p>Delivery: <strong>${formatCurrency(order.delivery)}</strong></p>
          ${order.discount > 0 ? `<p style="color: #dc2626;">Discount: -${formatCurrency(order.discount)}</p>` : ''}
          <p class="total-row">Total: ${formatCurrency(total)}</p>
        </div>
        <div class="footer">
          <p style="font-size: 16px; color: #334155; margin-bottom: 10px;">Thank you for your business!</p>
          <p>For any queries, please contact us with your order number.</p>
          <p style="margin-top: 15px; font-size: 12px;">Powered by OrderFlow BD</p>
        </div>
        <script>window.onload = () => window.print();</script>
      </body>
      </html>
    `);
    printWindow.document.close();
    showToast('Invoice sent to printer', 'success');
  };

  const handlePrintDeliverySlip = () => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Delivery Slip - ${order.orderNumber}</title>
        <style>
          body { font-family: 'Courier New', monospace; max-width: 400px; margin: 0 auto; padding: 20px; font-size: 12px; }
          .slip { border: 2px dashed #334155; padding: 15px; }
          .header { text-align: center; border-bottom: 1px dashed #94a3b8; padding-bottom: 10px; margin-bottom: 10px; }
          .logo { font-size: 18px; font-weight: bold; }
          .order-id { font-size: 24px; font-weight: bold; margin: 10px 0; }
          .section { margin: 10px 0; }
          .section-title { border-bottom: 1px solid #e2e8f0; padding-bottom: 3px; font-weight: bold; margin-bottom: 5px; }
          .cod-box { border: 2px solid #000; padding: 10px; margin: 15px 0; text-align: center; }
          .cod-amount { font-size: 28px; font-weight: bold; }
          .footer { text-align: center; margin-top: 15px; font-size: 10px; color: #64748b; }
          @media print { body { padding: 0; } }
        </style>
      </head>
      <body>
        <div class="slip">
          <div class="header">
            <div class="logo">OrderFlow BD</div>
            <div style="font-size: 10px;">Delivery Slip</div>
          </div>
          <div class="order-id">${order.orderNumber}</div>
          <div class="section">
            <div class="section-title">CUSTOMER</div>
            <p style="font-weight: bold; font-size: 14px;">${customer?.name}</p>
            <p>${customer?.phone}</p>
          </div>
          <div class="section">
            <div class="section-title">ADDRESS</div>
            <p style="font-size: 11px;">${customer?.address}, ${customer?.city}</p>
          </div>
          <div class="section">
            <div class="section-title">ITEMS</div>
            <p>${order.items.map(i => `${i.qty}x ${i.name}`).join(', ')}</p>
          </div>
          ${order.payment === 'cod' ? `
          <div class="cod-box">
            <div style="font-size: 12px;">CASH ON DELIVERY</div>
            <div class="cod-amount">${formatCurrency(total)}</div>
          </div>
          ` : `
          <div style="text-align: center; padding: 10px; border: 1px solid #10b981; background: #d1fae5; color: #065f46; font-weight: bold;">
            PREPAID - ${order.payment.replace('_', ' ').toUpperCase()}
          </div>
          `}
          ${order.customerNote ? `
          <div class="section">
            <div class="section-title">NOTE</div>
            <p style="font-size: 11px;">${order.customerNote}</p>
          </div>
          ` : ''}
          <div class="footer">
            ${order.courier ? `Courier: ${order.courier}` : 'Self Delivery'}<br>
            ${formatDate(order.createdAt)} | Powered by OrderFlow BD
          </div>
        </div>
        <script>window.onload = () => window.print();</script>
      </body>
      </html>
    `);
    printWindow.document.close();
    showToast('Delivery slip sent to printer', 'success');
  };

  const handleCopyTracking = () => {
    if (order.trackingCode) {
      navigator.clipboard.writeText(order.trackingCode);
      showToast('Tracking code copied!', 'success');
    }
  };

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
        <div className="flex items-start gap-4">
          <Button variant="ghost" onClick={onBack} className="-ml-3">
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-slate-900">{order.orderNumber}</h1>
              <Badge variant={order.status} size="md">
                {orderStatusOptions.find(s => s.value === order.status)?.label}
              </Badge>
            </div>
            <p className="text-slate-500 mt-1">Created: {formatDateTime(order.createdAt)}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Button variant="outline" onClick={handlePrintInvoice}>
            <Printer className="w-4 h-4" />
            Invoice
          </Button>
          <Button variant="outline" onClick={handlePrintDeliverySlip}>
            <FileText className="w-4 h-4" />
            Delivery Slip
          </Button>
          <Button variant="outline">
            <Edit3 className="w-4 h-4" />
            Edit
          </Button>
          <Button variant="primary">
            <RefreshCw className="w-4 h-4" />
            Update Status
          </Button>
        </div>
      </div>

      {/* Status Timeline */}
      {order.status !== 'cancelled' && order.status !== 'returned' && (
        <Card className="p-5">
          <OrderTimeline status={order.status} />
        </Card>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Order Items */}
        <Card className="xl:col-span-2">
          <div className="p-5 border-b border-slate-200">
            <h2 className="font-semibold text-slate-900">Order Items</h2>
          </div>
          <div className="divide-y divide-slate-100">
            {order.items.map((item, i) => {
              const product = demoProducts.find(p => p.id === item.productId);
              return (
                <div key={i} className="p-5 flex items-center gap-4 hover:bg-slate-50/50 transition-colors">
                  <div className="w-16 h-16 rounded-xl bg-slate-100 overflow-hidden border border-slate-200 flex-shrink-0">
                    {product ? (
                      <img src={product.image} alt={item.name} className="w-full h-full object-cover" />
                    ) : (
                      <Package className="w-8 h-8 text-slate-300 m-auto mt-4" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-slate-900">{item.name}</p>
                    {product?.category && (
                      <p className="text-xs text-slate-500 mt-0.5">{product.category}</p>
                    )}
                    <div className="flex items-center gap-4 mt-1 text-sm">
                      <span className="text-slate-500">Qty: <span className="font-medium text-slate-700">{item.qty}</span></span>
                      <span className="text-slate-500">@ <span className="font-medium text-slate-700">{formatCurrency(item.price)}</span></span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-slate-900">{formatCurrency(item.price * item.qty)}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Totals */}
          <div className="p-5 bg-slate-50/50 border-t border-slate-200">
            <div className="space-y-2 max-w-xs ml-auto">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Subtotal</span>
                <span className="text-slate-900">{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Delivery</span>
                <span className="text-slate-900">{formatCurrency(order.delivery)}</span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Discount</span>
                  <span className="text-red-600">-{formatCurrency(order.discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-lg font-bold pt-3 border-t border-slate-300">
                <span className="text-slate-900">Total</span>
                <span className="text-emerald-600">{formatCurrency(total)}</span>
              </div>
              <div className="flex justify-between text-sm text-slate-500 pt-1">
                <span>Estimated Profit</span>
                <span className="text-emerald-600 font-medium">{formatCurrency(orderProfit)}</span>
              </div>
            </div>
          </div>
        </Card>

        {/* Order Details */}
        <div className="space-y-6">
          {/* Payment Info */}
          <Card className="p-5">
            <h2 className="font-semibold text-slate-900 mb-4">Payment Information</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <div className="flex items-center gap-2">
                  <Wallet className="w-5 h-5 text-slate-400" />
                  <span className="text-slate-600">Status</span>
                </div>
                <Badge variant={order.payment}>
                  {paymentStatusOptions.find(p => p.value === order.payment)?.label}
                </Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-emerald-50 rounded-lg border border-emerald-200">
                <span className="text-emerald-700 font-medium">Total Amount</span>
                <span className="text-xl font-bold text-emerald-600">{formatCurrency(total)}</span>
              </div>
            </div>
          </Card>

          {/* Customer Info */}
          <Card className="p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-slate-900">Customer</h2>
              <Button variant="ghost" size="xs">View Profile</Button>
            </div>
            {customer && (
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white font-semibold text-lg">
                    {customer.name.charAt(0)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-slate-900">{customer.name}</p>
                      {customer.lifetimeValue > 50000 && (
                        <Crown className="w-4 h-4 text-amber-500" />
                      )}
                    </div>
                    <p className="text-sm text-slate-500">{customer.phone}</p>
                  </div>
                </div>
                <div className="pt-3 border-t border-slate-100 space-y-2">
                  <div className="flex items-start gap-2 text-sm">
                    <MapPin className="w-4 h-4 text-slate-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-slate-600">{customer.address}</p>
                      <p className="text-slate-500">{customer.city}, {customer.district}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <ShoppingBag className="w-4 h-4 text-slate-400" />
                    <span className="text-slate-600">{customer.totalOrders} orders</span>
                    <span className="text-slate-400">|</span>
                    <span className="text-emerald-600 font-medium">{formatCurrency(customer.lifetimeValue)} lifetime</span>
                  </div>
                </div>
              </div>
            )}
          </Card>

          {/* Courier Info */}
          <Card className="p-5">
            <h2 className="font-semibold text-slate-900 mb-4">Courier Details</h2>
            {order.courier ? (
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Truck className="w-5 h-5 text-slate-400" />
                    <span className="font-medium text-slate-700">{order.courier}</span>
                  </div>
                </div>
                {order.trackingCode && (
                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <span className="text-sm text-slate-500">Tracking Code</span>
                    <div className="flex items-center gap-2">
                      <code className="text-sm font-mono bg-slate-100 px-2 py-1 rounded">{order.trackingCode}</code>
                      <button
                        onClick={handleCopyTracking}
                        className="p-1 hover:bg-slate-200 rounded transition-colors"
                      >
                        <Copy className="w-4 h-4 text-slate-400" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <p className="text-sm text-slate-500">No courier assigned yet</p>
            )}
          </Card>

          {/* Notes */}
          {(order.customerNote || order.internalNote) && (
            <Card className="p-5">
              <h2 className="font-semibold text-slate-900 mb-3">Notes</h2>
              {order.customerNote && (
                <div className="mb-3">
                  <p className="text-xs text-slate-500 mb-1">Customer Note</p>
                  <p className="text-sm text-slate-700 bg-blue-50 p-3 rounded-lg border border-blue-100">{order.customerNote}</p>
                </div>
              )}
              {order.internalNote && (
                <div>
                  <p className="text-xs text-slate-500 mb-1">Internal Note</p>
                  <p className="text-sm text-slate-700 bg-amber-50 p-3 rounded-lg border border-amber-100">{order.internalNote}</p>
                </div>
              )}
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================
// PRODUCTS VIEW
// ============================================

function ProductsView() {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const { showToast } = useToast();

  const filteredProducts = demoProducts.filter(product =>
    (searchQuery === '' ||
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.sku?.toLowerCase().includes(searchQuery.toLowerCase())) &&
    (categoryFilter === 'all' || product.category === categoryFilter)
  );

  const getStockStatus = (stock: number): { label: string; variant: string; color: string } => {
    if (stock === 0) return { label: 'Out of Stock', variant: 'returned', color: 'red' };
    if (stock < 10) return { label: 'Low Stock', variant: 'low_stock', color: 'amber' };
    return { label: 'In Stock', variant: 'active', color: 'emerald' };
  };

  const handleExport = () => {
    const data = demoProducts.map(p => ({
      SKU: p.sku,
      Name: p.name,
      Category: p.category,
      Price: p.price,
      Cost: p.costPrice,
      Stock: p.stock,
      Status: p.status,
    }));
    exportToCSV(data, `products-export-${new Date().toISOString().split('T')[0]}`);
    showToast('Products exported successfully!', 'success');
  };

  // Calculate totals
  const totalValue = demoProducts.reduce((s, p) => s + p.price * p.stock, 0);
  const totalCostValue = demoProducts.reduce((s, p) => s + (p.costPrice || 0) * p.stock, 0);
  const potentialProfit = totalValue - totalCostValue;

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Products</h1>
          <p className="text-slate-500 mt-0.5">{demoProducts.length} products in catalog</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={handleExport}>
            <Download className="w-4 h-4" />
            Export
          </Button>
          <Button variant="primary" onClick={() => setShowAddModal(true)}>
            <Plus className="w-4 h-4" />
            Add Product
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4">
        <Card className="p-4">
          <p className="text-sm text-slate-500">Total Products</p>
          <p className="text-2xl font-bold text-slate-900">{demoProducts.length}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-slate-500">In Stock</p>
          <p className="text-2xl font-bold text-emerald-600">{demoProducts.filter(p => p.stock >= 10).length}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-slate-500">Low Stock</p>
          <p className="text-2xl font-bold text-amber-600">{demoProducts.filter(p => p.stock > 0 && p.stock < 10).length}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-slate-500">Out of Stock</p>
          <p className="text-2xl font-bold text-red-600">{demoProducts.filter(p => p.stock === 0).length}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-slate-500">Stock Value</p>
          <p className="text-xl font-bold text-slate-900">{formatCurrency(totalValue)}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-slate-500">Potential Profit</p>
          <p className="text-xl font-bold text-emerald-600">{formatCurrency(potentialProfit)}</p>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          <Select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="w-40"
          >
            <option value="all">All Categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </Select>
        </div>
      </Card>

      {/* Products Table - Desktop */}
      <Card className="hidden lg:block overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/50">
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-slate-600 uppercase tracking-wider">Product</th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-slate-600 uppercase tracking-wider">SKU</th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-slate-600 uppercase tracking-wider">Category</th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-slate-600 uppercase tracking-wider">Price</th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-slate-600 uppercase tracking-wider">Profit</th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-slate-600 uppercase tracking-wider">Stock</th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-slate-600 uppercase tracking-wider">Status</th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-slate-600 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredProducts.map((product) => {
                const stockStatus = getStockStatus(product.stock);
                const profit = product.price - (product.costPrice || 0);
                const profitMargin = ((profit / product.price) * 100).toFixed(0);
                return (
                  <tr key={product.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-lg bg-slate-100 overflow-hidden border border-slate-200">
                          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <p className="font-medium text-slate-900">{product.name}</p>
                          <p className="text-xs text-slate-500">{product.description?.slice(0, 40)}...</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <code className="text-sm text-slate-600 bg-slate-100 px-2 py-1 rounded">{product.sku}</code>
                    </td>
                    <td className="px-5 py-4 text-slate-600">{product.category}</td>
                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-900">{formatCurrency(product.price)}</p>
                      <p className="text-xs text-slate-500">Cost: {formatCurrency(product.costPrice || 0)}</p>
                    </td>
                    <td className="px-5 py-4">
                      <p className="font-semibold text-emerald-600">{formatCurrency(profit)}</p>
                      <p className="text-xs text-slate-500">{profitMargin}% margin</p>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <span className={cn(
                          'font-semibold',
                          stockStatus.color === 'emerald' ? 'text-emerald-600' :
                          stockStatus.color === 'amber' ? 'text-amber-600' : 'text-red-600'
                        )}>
                          {product.stock}
                        </span>
                        {product.stock < 10 && product.stock > 0 && (
                          <AlertTriangle className="w-4 h-4 text-amber-500" />
                        )}
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <Badge variant={stockStatus.variant} size="xs">{stockStatus.label}</Badge>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1">
                        <button className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Products Grid - Mobile */}
      <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-4">
        {filteredProducts.map((product) => {
          const stockStatus = getStockStatus(product.stock);
          const profit = product.price - (product.costPrice || 0);
          return (
            <Card key={product.id} className="overflow-hidden" hover>
              <div className="aspect-video bg-slate-100 overflow-hidden">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-medium text-slate-900">{product.name}</h3>
                    <p className="text-xs text-slate-500">{product.category} | {product.sku}</p>
                  </div>
                  <Badge variant={stockStatus.variant} size="xs">{stockStatus.label}</Badge>
                </div>
                <div className="flex items-center justify-between mt-3">
                  <div>
                    <p className="font-bold text-lg text-slate-900">{formatCurrency(product.price)}</p>
                    <p className="text-xs text-emerald-600">Profit: {formatCurrency(profit)}</p>
                  </div>
                  <p className="text-sm text-slate-500">{product.stock} in stock</p>
                </div>
                <div className="mt-3 flex justify-end gap-1">
                  <button className="p-1.5 text-slate-400 hover:text-emerald-600 rounded-lg">
                    <Eye className="w-4 h-4" />
                  </button>
                  <button className="p-1.5 text-slate-400 hover:text-blue-600 rounded-lg">
                    <Edit3 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Add Product Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Add New Product"
        subtitle="Fill in the product details below"
        size="lg"
        footer={
          <>
            <Button variant="outline" onClick={() => setShowAddModal(false)}>Cancel</Button>
            <Button variant="primary" onClick={() => { setShowAddModal(false); showToast('Product added successfully!', 'success'); }}>Add Product</Button>
          </>
        }
      >
        <form className="space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <Input label="Product Name" placeholder="Enter product name" className="col-span-2 sm:col-span-1" />
            <Input label="SKU" placeholder="e.g., PRD-001" className="col-span-2 sm:col-span-1" />
          </div>
          <Select label="Category">
            <option value="">Select category</option>
            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </Select>
          <Textarea label="Description" rows={2} placeholder="Product description..." />
          <div className="grid grid-cols-3 gap-4">
            <Input label="Price (BDT)" type="number" placeholder="0" />
            <Input label="Cost Price (BDT)" type="number" placeholder="0" />
            <Input label="Stock Quantity" type="number" placeholder="0" />
          </div>
        </form>
      </Modal>
    </div>
  );
}

// ============================================
// CUSTOMERS VIEW
// ============================================

function CustomersView() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<typeof demoCustomers[0] | null>(null);
  const { showToast } = useToast();

  const filteredCustomers = demoCustomers.filter(customer =>
    customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    customer.phone.includes(searchQuery)
  );

  const handleExport = () => {
    const data = demoCustomers.map(c => ({
      Name: c.name,
      Phone: c.phone,
      Address: c.address,
      City: c.city,
      District: c.district,
      'Total Orders': c.totalOrders,
      'Lifetime Value': c.lifetimeValue,
    }));
    exportToCSV(data, `customers-export-${new Date().toISOString().split('T')[0]}`);
    showToast('Customers exported successfully!', 'success');
  };

  // Calculate totals
  const totalLifetimeValue = demoCustomers.reduce((s, c) => s + c.lifetimeValue, 0);
  const avgLifetimeValue = Math.round(totalLifetimeValue / demoCustomers.length);
  const vipCustomers = demoCustomers.filter(c => c.lifetimeValue > 50000);

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Customers</h1>
          <p className="text-slate-500 mt-0.5">{demoCustomers.length} customers in database</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={handleExport}>
            <Download className="w-4 h-4" />
            Export
          </Button>
          <Button variant="primary" onClick={() => setShowAddModal(true)}>
            <Plus className="w-4 h-4" />
            Add Customer
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-blue-100">
              <Users className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Total Customers</p>
              <p className="text-xl font-bold text-slate-900">{demoCustomers.length}</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-100">
              <Star className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <p className="text-sm text-slate-500">VIP Customers</p>
              <p className="text-xl font-bold text-emerald-600">{vipCustomers.length}</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-100">
              <Crown className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Top Lifetime Value</p>
              <p className="text-xl font-bold text-amber-600">{formatCurrency(Math.max(...demoCustomers.map(c => c.lifetimeValue)))}</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-purple-100">
              <ShoppingBag className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Avg Orders</p>
              <p className="text-xl font-bold text-purple-600">{(demoCustomers.reduce((s, c) => s + c.totalOrders, 0) / demoCustomers.length).toFixed(1)}</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-cyan-100">
              <DollarSign className="w-5 h-5 text-cyan-600" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Total Lifetime Value</p>
              <p className="text-xl font-bold text-cyan-600">{formatCurrency(totalLifetimeValue)}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Search */}
      <Card className="p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search by name or phone..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>
      </Card>

      {/* Customers Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredCustomers.map((customer) => (
          <Card key={customer.id} className="p-5" hover>
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white font-bold text-lg">
                  {customer.name.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-slate-900">{customer.name}</h3>
                    {customer.lifetimeValue > 50000 && (
                      <Crown className="w-4 h-4 text-amber-500" />
                    )}
                  </div>
                  <p className="text-sm text-slate-500">{customer.phone}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedCustomer(customer)}
                className="p-1.5 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-slate-400" />
                <span className="text-slate-600 truncate">{customer.city}, {customer.district}</span>
              </div>
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-4 h-4 text-slate-400" />
                <span className="text-slate-600">{customer.totalOrders} orders</span>
              </div>
              <div className="flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-slate-400" />
                <span className="font-semibold text-emerald-600">{formatCurrency(customer.lifetimeValue)} lifetime</span>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Add Customer Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Add New Customer"
        subtitle="Enter customer information"
        footer={
          <>
            <Button variant="outline" onClick={() => setShowAddModal(false)}>Cancel</Button>
            <Button variant="primary" onClick={() => { setShowAddModal(false); showToast('Customer added successfully!', 'success'); }}>Add Customer</Button>
          </>
        }
      >
        <form className="space-y-4">
          <Input label="Customer Name" placeholder="Enter full name" />
          <Input label="Phone Number" placeholder="01XXXXXXXXX" />
          <Textarea label="Address" rows={2} placeholder="Full delivery address" />
          <div className="grid grid-cols-2 gap-4">
            <Input label="City" placeholder="City name" />
            <Select label="District">
              <option value="">Select district</option>
              {districts.map(d => <option key={d} value={d}>{d}</option>)}
            </Select>
          </div>
          <Textarea label="Notes" rows={2} placeholder="Any special notes about this customer..." />
        </form>
      </Modal>

      {/* Customer Detail Modal */}
      <Modal
        isOpen={!!selectedCustomer}
        onClose={() => setSelectedCustomer(null)}
        title={selectedCustomer?.name || 'Customer Details'}
        size="lg"
      >
        {selectedCustomer && (
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white font-bold text-2xl">
                {selectedCustomer.name.charAt(0)}
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900">{selectedCustomer.name}</h3>
                <p className="text-slate-500">{selectedCustomer.phone}</p>
                <div className="flex items-center gap-2 mt-1">
                  {selectedCustomer.lifetimeValue > 50000 && (
                    <Badge variant="active" size="xs"><Crown className="w-3 h-3" /> VIP Customer</Badge>
                  )}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="p-4 bg-slate-50 rounded-lg text-center">
                <p className="text-2xl font-bold text-slate-900">{selectedCustomer.totalOrders}</p>
                <p className="text-sm text-slate-500">Total Orders</p>
              </div>
              <div className="p-4 bg-emerald-50 rounded-lg text-center">
                <p className="text-2xl font-bold text-emerald-600">{formatCurrency(selectedCustomer.lifetimeValue)}</p>
                <p className="text-sm text-slate-500">Lifetime Value</p>
              </div>
              <div className="p-4 bg-blue-50 rounded-lg text-center">
                <p className="text-2xl font-bold text-blue-600">{formatCurrency(Math.round(selectedCustomer.lifetimeValue / selectedCustomer.totalOrders))}</p>
                <p className="text-sm text-slate-500">Avg Order</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-slate-400 mt-0.5" />
                <div>
                  <p className="font-medium text-slate-900">Address</p>
                  <p className="text-sm text-slate-600">{selectedCustomer.address}</p>
                  <p className="text-sm text-slate-500">{selectedCustomer.city}, {selectedCustomer.district}</p>
                </div>
              </div>
              {selectedCustomer.notes && (
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-slate-400 mt-0.5" />
                  <div>
                    <p className="font-medium text-slate-900">Notes</p>
                    <p className="text-sm text-slate-600">{selectedCustomer.notes}</p>
                  </div>
                </div>
              )}
            </div>

            <div>
              <h4 className="font-medium text-slate-900 mb-3">Recent Orders</h4>
              <div className="space-y-2">
                {demoOrders.filter(o => o.customerId === selectedCustomer.id).slice(0, 3).map(order => (
                  <div key={order.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <div>
                      <span className="font-medium text-emerald-600">{order.orderNumber}</span>
                      <span className="text-slate-500 ml-2 text-sm">{formatDate(order.createdAt)}</span>
                    </div>
                    <Badge variant={order.status} size="xs">
                      {orderStatusOptions.find(s => s.value === order.status)?.label}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

// ============================================
// REPORTS VIEW
// ============================================

function ReportsView() {
  const [dateRange, setDateRange] = useState('7days');
  const { showToast } = useToast();

  const totalSales = demoOrders.reduce((sum, o) => {
    if (o.status === 'cancelled') return sum;
    const subtotal = o.items.reduce((s, i) => s + i.price * i.qty, 0);
    return sum + subtotal + o.delivery - o.discount;
  }, 0);

  const totalOrders = demoOrders.filter(o => o.status !== 'cancelled').length;
  const deliveredOrders = demoOrders.filter(o => o.status === 'delivered').length;
  const returnedOrders = demoOrders.filter(o => o.status === 'returned').length;

  const codAmount = demoOrders
    .filter(o => o.payment === 'cod' && o.status !== 'cancelled')
    .reduce((sum, o) => {
      const subtotal = o.items.reduce((s, i) => s + i.price * i.qty, 0);
      return sum + subtotal + o.delivery - o.discount;
    }, 0);

  const paidAmount = demoOrders
    .filter(o => o.payment === 'fully_paid' && o.status !== 'cancelled')
    .reduce((sum, o) => {
      const subtotal = o.items.reduce((s, i) => s + i.price * i.qty, 0);
      return sum + subtotal + o.delivery - o.discount;
    }, 0);

  const handleExport = () => {
    const data = [
      { Metric: 'Total Sales', Value: totalSales },
      { Metric: 'Total Orders', Value: totalOrders },
      { Metric: 'Delivered Orders', Value: deliveredOrders },
      { Metric: 'Returned Orders', Value: returnedOrders },
      { Metric: 'COD Amount', Value: codAmount },
      { Metric: 'Paid Amount', Value: paidAmount },
    ];
    exportToCSV(data, `sales-report-${new Date().toISOString().split('T')[0]}`);
    showToast('Report exported!', 'success');
  };

  const avgOrderValue = Math.round(totalSales / totalOrders);

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Reports</h1>
          <p className="text-slate-500 mt-0.5">Analyze your business performance</p>
        </div>
        <div className="flex items-center gap-2">
          <Select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="w-40"
          >
            <option value="7days">Last 7 days</option>
            <option value="30days">Last 30 days</option>
            <option value="month">This month</option>
            <option value="year">This year</option>
          </Select>
          <Button variant="outline" onClick={handleExport}>
            <Download className="w-4 h-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-5">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-emerald-100">
              <DollarSign className="w-6 h-6 text-emerald-600" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Total Sales</p>
              <p className="text-xl font-bold text-slate-900">{formatCurrency(totalSales)}</p>
              <p className="text-xs text-emerald-600">+8% vs last month</p>
            </div>
          </div>
        </Card>
        <Card className="p-5">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-blue-100">
              <ShoppingBag className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Total Orders</p>
              <p className="text-xl font-bold text-slate-900">{totalOrders}</p>
              <p className="text-xs text-blue-600">+12% vs last month</p>
            </div>
          </div>
        </Card>
        <Card className="p-5">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-green-100">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Delivered</p>
              <p className="text-xl font-bold text-green-600">{deliveredOrders}</p>
              <p className="text-xs text-green-600">{Math.round(deliveredOrders/totalOrders*100)}% rate</p>
            </div>
          </div>
        </Card>
        <Card className="p-5">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-red-100">
              <RefreshCw className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Returned</p>
              <p className="text-xl font-bold text-red-600">{returnedOrders}</p>
              <p className="text-xs text-red-600">{Math.round(returnedOrders/totalOrders*100)}% rate</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Additional Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-5">
          <p className="text-sm text-slate-500">Average Order Value</p>
          <p className="text-2xl font-bold text-slate-900">{formatCurrency(avgOrderValue)}</p>
          <p className="text-xs text-emerald-600 mt-1">+5% vs last week</p>
        </Card>
        <Card className="p-5">
          <p className="text-sm text-slate-500">Conversion Rate</p>
          <p className="text-2xl font-bold text-slate-900">68%</p>
          <p className="text-xs text-emerald-600 mt-1">+3% vs last week</p>
        </Card>
        <Card className="p-5">
          <p className="text-sm text-slate-500">Delivery Success</p>
          <p className="text-2xl font-bold text-emerald-600">{Math.round(deliveredOrders/totalOrders*100)}%</p>
          <p className="text-xs text-emerald-600 mt-1">On target</p>
        </Card>
        <Card className="p-5">
          <p className="text-sm text-slate-500">Customer Retention</p>
          <p className="text-2xl font-bold text-blue-600">45%</p>
          <p className="text-xs text-blue-600 mt-1">+8% vs last month</p>
        </Card>
      </div>

      {/* Payment Summary & Monthly Revenue */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-5">
          <h2 className="font-semibold text-slate-900 mb-4">Payment Summary</h2>
          <div className="grid grid-cols-2 gap-3">
            <div className="p-4 bg-orange-50 rounded-xl border border-orange-100">
              <p className="text-sm text-orange-700">COD Amount</p>
              <p className="text-xl font-bold text-orange-900 mt-1">{formatCurrency(codAmount)}</p>
              <p className="text-xs text-orange-600 mt-1">{demoOrders.filter(o => o.payment === 'cod').length} orders</p>
            </div>
            <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100">
              <p className="text-sm text-emerald-700">Paid Amount</p>
              <p className="text-xl font-bold text-emerald-900 mt-1">{formatCurrency(paidAmount)}</p>
              <p className="text-xs text-emerald-600 mt-1">{demoOrders.filter(o => o.payment === 'fully_paid').length} orders</p>
            </div>
            <div className="p-4 bg-amber-50 rounded-xl border border-amber-100">
              <p className="text-sm text-amber-700">Advance Payments</p>
              <p className="text-xl font-bold text-amber-900 mt-1">{formatCurrency(3000)}</p>
              <p className="text-xs text-amber-600 mt-1">2 orders</p>
            </div>
            <div className="p-4 bg-red-50 rounded-xl border border-red-100">
              <p className="text-sm text-red-700">Due Amount</p>
              <p className="text-xl font-bold text-red-900 mt-1">{formatCurrency(500)}</p>
              <p className="text-xs text-red-600 mt-1">1 order</p>
            </div>
          </div>
        </Card>

        <Card className="p-5">
          <h2 className="font-semibold text-slate-900 mb-4">Monthly Revenue</h2>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salesByMonth}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} tickFormatter={(v) => `${v / 1000}k`} />
                <Tooltip formatter={(value: number) => [formatCurrency(value), 'Revenue']} />
                <Bar dataKey="sales" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Top Products */}
      <Card className="p-5">
        <h2 className="font-semibold text-slate-900 mb-4">Top Selling Products</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left py-3 text-xs font-semibold text-slate-500 uppercase">Rank</th>
                <th className="text-left py-3 text-xs font-semibold text-slate-500 uppercase">Product</th>
                <th className="text-left py-3 text-xs font-semibold text-slate-500 uppercase">Units Sold</th>
                <th className="text-left py-3 text-xs font-semibold text-slate-500 uppercase">Revenue</th>
                <th className="text-left py-3 text-xs font-semibold text-slate-500 uppercase">Growth</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {topProductsThisMonth.map((product, i) => (
                <tr key={product.id} className="hover:bg-slate-50">
                  <td className="py-3">
                    <span className={cn(
                      'w-7 h-7 rounded-lg flex items-center justify-center text-sm font-bold',
                      i === 0 ? 'bg-amber-100 text-amber-700' :
                      i === 1 ? 'bg-slate-200 text-slate-600' :
                      i === 2 ? 'bg-orange-100 text-orange-700' :
                      'bg-slate-100 text-slate-500'
                    )}>
                      {i + 1}
                    </span>
                  </td>
                  <td className="py-3 font-medium text-slate-900">{product.name}</td>
                  <td className="py-3 text-slate-600">{product.sold}</td>
                  <td className="py-3 font-semibold text-slate-900">{formatCurrency(product.revenue)}</td>
                  <td className="py-3">
                    <span className={cn(
                      'flex items-center gap-1 text-sm font-medium',
                      product.growth >= 0 ? 'text-emerald-600' : 'text-red-600'
                    )}>
                      {product.growth >= 0 ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                      {Math.abs(product.growth)}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

// ============================================
// COURIER EXPORT VIEW
// ============================================

function CourierExportView() {
  const [selectedOrders, setSelectedOrders] = useState<string[]>([]);
  const { showToast } = useToast();

  const pendingOrders = demoOrders.filter(o =>
    !['delivered', 'cancelled', 'returned'].includes(o.status)
  );

  const handleExport = () => {
    const data = pendingOrders.map(o => {
      const customer = demoCustomers.find(c => c.id === o.customerId);
      const subtotal = o.items.reduce((s, i) => s + i.price * i.qty, 0);
      const total = subtotal + o.delivery - o.discount;
      return {
        'Order ID': o.orderNumber,
        'Customer Name': customer?.name || '',
        'Phone': customer?.phone || '',
        'Address': customer?.address || '',
        'Area': customer?.city || '',
        'Products': o.items.map(i => `${i.qty}x ${i.name}`).join(', '),
        'COD Amount': total,
        'Courier': o.courier || '',
      };
    });
    exportToCSV(data, `courier-export-${new Date().toISOString().split('T')[0]}`);
    showToast('Courier list exported!', 'success');
  };

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Courier Export</h1>
          <p className="text-slate-500 mt-0.5">{pendingOrders.length} orders ready for export</p>
        </div>
        <Button variant="primary" onClick={handleExport}>
          <Download className="w-4 h-4" />
          Export to CSV
        </Button>
      </div>

      {/* Export Options */}
      <Card className="p-5">
        <h2 className="font-semibold text-slate-900 mb-4">Export Options</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Select label="Date Range">
            <option>Today</option>
            <option>Last 7 days</option>
            <option>Last 30 days</option>
            <option>Custom range</option>
          </Select>
          <Select label="Order Status">
            <option>All Pending</option>
            <option>Confirmed</option>
            <option>Packed</option>
            <option>Sent to Courier</option>
          </Select>
          <Select label="Courier Partner">
            <option>All Couriers</option>
            {courierOptions.map(c => <option key={c}>{c}</option>)}
          </Select>
        </div>
      </Card>

      {/* Orders Table */}
      <Card>
        <div className="px-5 py-4 border-b border-slate-200">
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2">
              <input type="checkbox" className="rounded border-slate-300" />
              <span className="text-sm text-slate-600">Select All</span>
            </label>
            <p className="text-sm text-slate-500">{pendingOrders.length} orders</p>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                <th className="text-left px-5 py-3 text-xs font-semibold text-slate-600 uppercase">
                  <input type="checkbox" className="rounded border-slate-300" />
                </th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-slate-600 uppercase">Order</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-slate-600 uppercase">Customer</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-slate-600 uppercase">Phone</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-slate-600 uppercase">Address</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-slate-600 uppercase">COD</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-slate-600 uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {pendingOrders.map(order => {
                const customer = demoCustomers.find(c => c.id === order.customerId);
                const total = order.items.reduce((s, i) => s + i.price * i.qty, 0) + order.delivery - order.discount;
                return (
                  <tr key={order.id} className="hover:bg-slate-50">
                    <td className="px-5 py-4">
                      <input
                        type="checkbox"
                        checked={selectedOrders.includes(order.id)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedOrders([...selectedOrders, order.id]);
                          } else {
                            setSelectedOrders(selectedOrders.filter(id => id !== order.id));
                          }
                        }}
                        className="rounded border-slate-300"
                      />
                    </td>
                    <td className="px-5 py-4 font-medium text-emerald-600">{order.orderNumber}</td>
                    <td className="px-5 py-4 text-slate-900">{customer?.name}</td>
                    <td className="px-5 py-4 text-slate-600">{customer?.phone}</td>
                    <td className="px-5 py-4 text-slate-600 max-w-xs truncate">{customer?.address}</td>
                    <td className="px-5 py-4 font-semibold text-slate-900">{formatCurrency(total)}</td>
                    <td className="px-5 py-4">
                      <Badge variant={order.status} size="xs">
                        {orderStatusOptions.find(s => s.value === order.status)?.label}
                      </Badge>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

// ============================================
// PRINT DOCUMENTS VIEW
// ============================================

function PrintDocumentsView() {
  const { showToast } = useToast();

  const handlePrintInvoice = (order: typeof demoOrders[0]) => {
    const customer = demoCustomers.find(c => c.id === order.customerId);
    const subtotal = order.items.reduce((s, i) => s + i.price * i.qty, 0);
    const total = subtotal + order.delivery - order.discount;

    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head><title>Invoice - ${order.orderNumber}</title></head>
      <body style="font-family: Arial, sans-serif; padding: 40px; max-width: 800px; margin: 0 auto;">
        <h1 style="border-bottom: 3px solid #10b981; padding-bottom: 10px;">OrderFlow BD - Invoice</h1>
        <p><strong>Order:</strong> ${order.orderNumber}</p>
        <p><strong>Date:</strong> ${formatDate(order.createdAt)}</p>
        <p><strong>Customer:</strong> ${customer?.name}</p>
        <p><strong>Phone:</strong> ${customer?.phone}</p>
        <p><strong>Address:</strong> ${customer?.address}, ${customer?.city}</p>
        <hr/>
        <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
          <tr style="background: #f1f5f9;"><th style="border: 1px solid #e2e8f0; padding: 10px; text-align: left;">Product</th><th style="border: 1px solid #e2e8f0; padding: 10px;">Qty</th><th style="border: 1px solid #e2e8f0; padding: 10px;">Price</th><th style="border: 1px solid #e2e8f0; padding: 10px;">Total</th></tr>
          ${order.items.map(i => `<tr><td style="border: 1px solid #e2e8f0; padding: 10px;">${i.name}</td><td style="border: 1px solid #e2e8f0; padding: 10px; text-align: center;">${i.qty}</td><td style="border: 1px solid #e2e8f0; padding: 10px;">${formatCurrency(i.price)}</td><td style="border: 1px solid #e2e8f0; padding: 10px; font-weight: bold;">${formatCurrency(i.price * i.qty)}</td></tr>`).join('')}
        </table>
        <p>Subtotal: ${formatCurrency(subtotal)}</p>
        <p>Delivery: ${formatCurrency(order.delivery)}</p>
        ${order.discount > 0 ? `<p>Discount: -${formatCurrency(order.discount)}</p>` : ''}
        <p style="font-size: 24px; font-weight: bold; color: #10b981;">Total: ${formatCurrency(total)}</p>
        <hr/>
        <p style="color: #64748b;">Thank you for your business!</p>
        <script>window.onload = () => window.print();</script>
      </body>
      </html>
    `);
    printWindow.document.close();
    showToast('Invoice sent to printer!', 'success');
  };

  return (
    <div className="space-y-6 pb-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Print Documents</h1>
        <p className="text-slate-500 mt-0.5">Generate invoices and delivery slips</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-5">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-xl bg-emerald-100">
              <FileText className="w-6 h-6 text-emerald-600" />
            </div>
            <div>
              <h2 className="font-semibold text-slate-900">Invoices</h2>
              <p className="text-sm text-slate-500">Detailed customer invoices</p>
            </div>
          </div>
          <p className="text-sm text-slate-600 mb-4">Generate professional invoices with product details, pricing, and payment information.</p>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {demoOrders.slice(0, 6).map(order => (
              <button
                key={order.id}
                onClick={() => handlePrintInvoice(order)}
                className="w-full flex items-center justify-between p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors text-left"
              >
                <div>
                  <span className="font-medium text-slate-900">{order.orderNumber}</span>
                  <span className="text-slate-500 ml-2 text-sm">{formatDate(order.createdAt)}</span>
                </div>
                <Printer className="w-4 h-4 text-emerald-600" />
              </button>
            ))}
          </div>
        </Card>

        <Card className="p-5">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-xl bg-blue-100">
              <Truck className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h2 className="font-semibold text-slate-900">Delivery Slips</h2>
              <p className="text-sm text-slate-500">Courier-ready labels</p>
            </div>
          </div>
          <p className="text-sm text-slate-600 mb-4">Print compact delivery slips with customer address and COD amount for couriers.</p>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {demoOrders.filter(o => !['delivered', 'cancelled'].includes(o.status)).slice(0, 6).map(order => (
              <button
                key={order.id}
                onClick={() => handlePrintInvoice(order)}
                className="w-full flex items-center justify-between p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors text-left"
              >
                <div>
                  <span className="font-medium text-slate-900">{order.orderNumber}</span>
                  <span className="text-slate-500 ml-2 text-sm">{formatDate(order.createdAt)}</span>
                </div>
                <Printer className="w-4 h-4 text-blue-600" />
              </button>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

// ============================================
// DISCOUNTS VIEW
// ============================================

function DiscountsView() {
  const [showAddModal, setShowAddModal] = useState(false);
  const { showToast } = useToast();

  const discounts = [
    { id: '1', code: 'WELCOME10', type: 'percentage', value: 10, uses: 45, maxUses: 100, status: 'active', expiresAt: '2026-12-31' },
    { id: '2', code: 'SUMMER25', type: 'percentage', value: 25, uses: 128, maxUses: 200, status: 'active', expiresAt: '2026-08-31' },
    { id: '3', code: 'FLAT100', type: 'fixed', value: 100, uses: 32, maxUses: 50, status: 'active', expiresAt: '2026-09-30' },
    { id: '4', code: 'NEWUSER', type: 'percentage', value: 15, uses: 200, maxUses: 200, status: 'expired', expiresAt: '2026-06-30' },
  ];

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Discounts</h1>
          <p className="text-slate-500 mt-0.5">Manage discount codes and promotions</p>
        </div>
        <Button variant="primary" onClick={() => setShowAddModal(true)}>
          <Plus className="w-4 h-4" />
          Create Discount
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Card className="p-4">
          <p className="text-sm text-slate-500">Total Codes</p>
          <p className="text-2xl font-bold text-slate-900">{discounts.length}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-slate-500">Active</p>
          <p className="text-2xl font-bold text-emerald-600">{discounts.filter(d => d.status === 'active').length}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-slate-500">Total Uses</p>
          <p className="text-2xl font-bold text-blue-600">{discounts.reduce((s, d) => s + d.uses, 0)}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-slate-500">Avg Savings</p>
          <p className="text-2xl font-bold text-amber-600">৳125</p>
        </Card>
      </div>

      {/* Discounts Table */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/50">
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-slate-600 uppercase tracking-wider">Code</th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-slate-600 uppercase tracking-wider">Discount</th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-slate-600 uppercase tracking-wider">Uses</th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-slate-600 uppercase tracking-wider">Expires</th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-slate-600 uppercase tracking-wider">Status</th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-slate-600 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {discounts.map((discount) => (
                <tr key={discount.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-5 py-4">
                    <code className="text-sm font-mono bg-slate-100 px-2 py-1 rounded">{discount.code}</code>
                  </td>
                  <td className="px-5 py-4">
                    <span className="font-semibold text-emerald-600">
                      {discount.type === 'percentage' ? `${discount.value}%` : formatCurrency(discount.value)}
                    </span>
                    <span className="text-xs text-slate-500 block">{discount.type === 'percentage' ? 'Percentage off' : 'Fixed amount'}</span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-emerald-500 rounded-full"
                          style={{ width: `${(discount.uses / discount.maxUses) * 100}%` }}
                        />
                      </div>
                      <span className="text-sm text-slate-600">{discount.uses}/{discount.maxUses}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-sm text-slate-600">{formatDate(discount.expiresAt)}</td>
                  <td className="px-5 py-4">
                    <Badge variant={discount.status === 'active' ? 'active' : 'returned'} size="xs">
                      {discount.status === 'active' ? 'Active' : 'Expired'}
                    </Badge>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1">
                      <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Add Discount Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Create Discount Code"
        subtitle="Set up a new discount or promotion"
        footer={
          <>
            <Button variant="outline" onClick={() => setShowAddModal(false)}>Cancel</Button>
            <Button variant="primary" onClick={() => { setShowAddModal(false); showToast('Discount created!', 'success'); }}>Create</Button>
          </>
        }
      >
        <form className="space-y-4">
          <Input label="Discount Code" placeholder="e.g., SUMMER20" />
          <div className="grid grid-cols-2 gap-4">
            <Select label="Discount Type">
              <option value="percentage">Percentage</option>
              <option value="fixed">Fixed Amount</option>
            </Select>
            <Input label="Value" type="number" placeholder="10" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Max Uses" type="number" placeholder="100" />
            <Input label="Expires At" type="date" />
          </div>
          <Textarea label="Description" rows={2} placeholder="Optional description for this discount..." />
        </form>
      </Modal>
    </div>
  );
}

// ============================================
// ANALYTICS VIEW
// ============================================

function AnalyticsView() {
  const [dateRange, setDateRange] = useState('30days');

  // Calculate analytics data
  const totalRevenue = salesByMonth.reduce((s, m) => s + m.sales, 0);
  const avgMonthlyRevenue = Math.round(totalRevenue / salesByMonth.length);
  const totalOrdersCount = salesByMonth.reduce((s, m) => s + m.orders, 0);
  const avgOrderValue = Math.round(totalRevenue / totalOrdersCount);

  const customerGrowth = [
    { month: 'Jan', new: 45, returning: 20 },
    { month: 'Feb', new: 52, returning: 28 },
    { month: 'Mar', new: 48, returning: 35 },
    { month: 'Apr', new: 65, returning: 42 },
    { month: 'May', new: 72, returning: 50 },
    { month: 'Jun', new: 85, returning: 68 },
  ];

  const productPerformance = demoProducts.slice(0, 6).map(p => ({
    name: p.name,
    sales: Math.floor(Math.random() * 50) + 10,
    revenue: p.price * (Math.floor(Math.random() * 50) + 10),
    stock: p.stock,
  }));

  const hourlyOrders = [
    { hour: '8am', orders: 3 },
    { hour: '10am', orders: 8 },
    { hour: '12pm', orders: 12 },
    { hour: '2pm', orders: 15 },
    { hour: '4pm', orders: 18 },
    { hour: '6pm', orders: 22 },
    { hour: '8pm', orders: 28 },
    { hour: '10pm', orders: 14 },
  ];

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Analytics</h1>
          <p className="text-slate-500 mt-0.5">Deep insights into your business performance</p>
        </div>
        <div className="flex items-center gap-3">
          <Select value={dateRange} onChange={(e) => setDateRange(e.target.value)} className="w-40">
            <option value="7days">Last 7 Days</option>
            <option value="30days">Last 30 Days</option>
            <option value="90days">Last 90 Days</option>
            <option value="year">This Year</option>
          </Select>
          <Button variant="outline">
            <Download className="w-4 h-4" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Revenue Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-slate-500">Total Revenue</p>
              <p className="mt-1.5 text-2xl font-bold text-slate-900">{formatCurrency(totalRevenue)}</p>
              <div className="mt-2 flex items-center gap-1 text-emerald-600 text-sm font-medium">
                <ArrowUpRight className="w-4 h-4" />
                +12.5%
              </div>
            </div>
            <div className="p-3 rounded-xl bg-emerald-100">
              <DollarSign className="w-5 h-5 text-emerald-600" />
            </div>
          </div>
        </Card>
        <Card className="p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-slate-500">Avg Monthly Revenue</p>
              <p className="mt-1.5 text-2xl font-bold text-slate-900">{formatCurrency(avgMonthlyRevenue)}</p>
              <div className="mt-2 flex items-center gap-1 text-emerald-600 text-sm font-medium">
                <ArrowUpRight className="w-4 h-4" />
                +8.3%
              </div>
            </div>
            <div className="p-3 rounded-xl bg-blue-100">
              <TrendingUp className="w-5 h-5 text-blue-600" />
            </div>
          </div>
        </Card>
        <Card className="p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-slate-500">Avg Order Value</p>
              <p className="mt-1.5 text-2xl font-bold text-slate-900">{formatCurrency(avgOrderValue)}</p>
              <div className="mt-2 flex items-center gap-1 text-emerald-600 text-sm font-medium">
                <ArrowUpRight className="w-4 h-4" />
                +5.2%
              </div>
            </div>
            <div className="p-3 rounded-xl bg-purple-100">
              <Target className="w-5 h-5 text-purple-600" />
            </div>
          </div>
        </Card>
        <Card className="p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-slate-500">Conversion Rate</p>
              <p className="mt-1.5 text-2xl font-bold text-slate-900">24.8%</p>
              <div className="mt-2 flex items-center gap-1 text-emerald-600 text-sm font-medium">
                <ArrowUpRight className="w-4 h-4" />
                +2.1%
              </div>
            </div>
            <div className="p-3 rounded-xl bg-amber-100">
              <Percent className="w-5 h-5 text-amber-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Revenue Chart */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="font-semibold text-slate-900">Revenue Trend</h2>
            <p className="text-sm text-slate-500">Monthly revenue comparison</p>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-emerald-500" />
              <span className="text-slate-600">Revenue</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-500" />
              <span className="text-slate-600">Orders</span>
            </div>
          </div>
        </div>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={salesByMonth}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
              <YAxis yAxisId="left" stroke="#64748b" fontSize={12} tickFormatter={(v) => `${v/1000}k`} />
              <YAxis yAxisId="right" orientation="right" stroke="#64748b" fontSize={12} />
              <Tooltip
                formatter={(value: number, name: string) => [name === 'sales' ? formatCurrency(value) : value, name === 'sales' ? 'Revenue' : 'Orders']}
                contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0' }}
              />
              <Bar yAxisId="left" dataKey="sales" fill="#10b981" radius={[4, 4, 0, 0]} />
              <Line yAxisId="right" type="monotone" dataKey="orders" stroke="#3b82f6" strokeWidth={2} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Two Column Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Customer Growth */}
        <Card className="p-6">
          <h2 className="font-semibold text-slate-900 mb-4">Customer Growth</h2>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={customerGrowth}>
                <defs>
                  <linearGradient id="newG" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="retG" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip contentStyle={{ borderRadius: '8px' }} />
                <Area type="monotone" dataKey="new" stroke="#10b981" fill="url(#newG)" name="New Customers" />
                <Area type="monotone" dataKey="returning" stroke="#3b82f6" fill="url(#retG)" name="Returning" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-4">
            <div className="p-3 bg-emerald-50 rounded-lg">
              <p className="text-emerald-600 font-semibold">367 New</p>
              <p className="text-xs text-slate-500">This period</p>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg">
              <p className="text-blue-600 font-semibold">243 Returning</p>
              <p className="text-xs text-slate-500">This period</p>
            </div>
          </div>
        </Card>

        {/* Order Peak Hours */}
        <Card className="p-6">
          <h2 className="font-semibold text-slate-900 mb-4">Order Peak Hours</h2>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={hourlyOrders}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="hour" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip contentStyle={{ borderRadius: '8px' }} />
                <Bar dataKey="orders" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 p-3 bg-purple-50 rounded-lg">
            <p className="text-sm text-slate-600">
              <span className="font-semibold text-purple-600">Peak time:</span> 8pm - 10pm (30% of orders)
            </p>
          </div>
        </Card>
      </div>

      {/* Product Performance */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-semibold text-slate-900">Product Performance</h2>
          <Button variant="ghost" size="sm">View All</Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Product</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Sales</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Revenue</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Stock</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Performance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {productPerformance.map((product, i) => (
                <tr key={i} className="hover:bg-slate-50/50">
                  <td className="px-4 py-3 font-medium text-slate-900">{product.name}</td>
                  <td className="px-4 py-3 text-right text-slate-600">{product.sales}</td>
                  <td className="px-4 py-3 text-right font-semibold text-slate-900">{formatCurrency(product.revenue)}</td>
                  <td className="px-4 py-3 text-right">
                    <span className={cn(
                      'font-semibold',
                      product.stock < 10 ? 'text-amber-600' : 'text-emerald-600'
                    )}>
                      {product.stock}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="w-24 h-2 bg-slate-100 rounded-full ml-auto overflow-hidden">
                      <div
                        className={cn(
                          'h-full rounded-full',
                          product.stock < 10 ? 'bg-amber-500' : 'bg-emerald-500'
                        )}
                        style={{ width: `${Math.min(product.sales * 2, 100)}%` }}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

// ============================================
// INVENTORY VIEW
// ============================================

function InventoryView() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const { showToast } = useToast();

  const lowStockProducts = demoProducts.filter(p => p.stock < 10);
  const outOfStockProducts = demoProducts.filter(p => p.stock === 0);

  const filteredProducts = demoProducts.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    if (filter === 'low') return matchesSearch && p.stock < 10 && p.stock > 0;
    if (filter === 'out') return matchesSearch && p.stock === 0;
    if (filter === 'normal') return matchesSearch && p.stock >= 10;
    return matchesSearch;
  });

  const totalStock = demoProducts.reduce((s, p) => s + p.stock, 0);
  const stockValue = demoProducts.reduce((s, p) => s + p.price * p.stock, 0);
  const costValue = demoProducts.reduce((s, p) => s + (p.costPrice || 0) * p.stock, 0);

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Inventory Management</h1>
          <p className="text-slate-500 mt-0.5">Track and manage your product stock levels</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Download className="w-4 h-4" />
            Export Report
          </Button>
          <Button variant="primary">
            <Plus className="w-4 h-4" />
            Add Product
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <Card className="p-4">
          <p className="text-sm text-slate-500">Total Products</p>
          <p className="text-2xl font-bold text-slate-900">{demoProducts.length}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-slate-500">Total Stock</p>
          <p className="text-2xl font-bold text-emerald-600">{totalStock}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-slate-500">Stock Value</p>
          <p className="text-xl font-bold text-slate-900">{formatCurrency(stockValue)}</p>
        </Card>
        <Card className="p-4 border-amber-200 bg-amber-50">
          <p className="text-sm text-amber-700">Low Stock Alert</p>
          <p className="text-2xl font-bold text-amber-600">{lowStockProducts.length}</p>
        </Card>
        <Card className="p-4 border-red-200 bg-red-50">
          <p className="text-sm text-red-700">Out of Stock</p>
          <p className="text-2xl font-bold text-red-600">{outOfStockProducts.length}</p>
        </Card>
      </div>

      {/* Low Stock Alert */}
      {lowStockProducts.length > 0 && (
        <Card className="p-4 border-amber-200 bg-gradient-to-r from-amber-50 to-orange-50">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="font-semibold text-amber-900">Low Stock Warning</p>
              <p className="text-sm text-amber-700 mt-1">
                {lowStockProducts.length} products are running low on stock. Consider restocking soon.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {lowStockProducts.slice(0, 4).map(p => (
                  <span key={p.id} className="px-2 py-1 bg-amber-100 rounded text-xs text-amber-800">
                    {p.name} ({p.stock} left)
                  </span>
                ))}
                {lowStockProducts.length > 4 && (
                  <span className="px-2 py-1 bg-amber-100 rounded text-xs text-amber-800">
                    +{lowStockProducts.length - 4} more
                  </span>
                )}
              </div>
            </div>
            <Button variant="outline" size="sm">Restock</Button>
          </div>
        </Card>
      )}

      {/* Filters */}
      <Card className="p-4">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          <div className="flex gap-2">
            {[
              { id: 'all', label: 'All' },
              { id: 'normal', label: 'In Stock' },
              { id: 'low', label: 'Low Stock' },
              { id: 'out', label: 'Out of Stock' },
            ].map(f => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={cn(
                  'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
                  filter === f.id
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Inventory Table */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/50">
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-slate-600 uppercase">Product</th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-slate-600 uppercase">SKU</th>
                <th className="text-center px-5 py-3.5 text-xs font-semibold text-slate-600 uppercase">Stock</th>
                <th className="text-center px-5 py-3.5 text-xs font-semibold text-slate-600 uppercase">Status</th>
                <th className="text-right px-5 py-3.5 text-xs font-semibold text-slate-600 uppercase">Value</th>
                <th className="text-center px-5 py-3.5 text-xs font-semibold text-slate-600 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredProducts.map((product) => {
                const stockStatus = product.stock === 0
                  ? { label: 'Out of Stock', color: 'red' }
                  : product.stock < 10
                    ? { label: 'Low Stock', color: 'amber' }
                    : { label: 'In Stock', color: 'emerald' };
                return (
                  <tr key={product.id} className="hover:bg-slate-50/50">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-lg bg-slate-100 overflow-hidden border border-slate-200">
                          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <p className="font-medium text-slate-900">{product.name}</p>
                          <p className="text-xs text-slate-500">{product.category}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <code className="text-sm bg-slate-100 px-2 py-1 rounded">{product.sku}</code>
                    </td>
                    <td className="px-5 py-4 text-center">
                      <span className={cn(
                        'text-xl font-bold',
                        stockStatus.color === 'emerald' ? 'text-emerald-600' :
                        stockStatus.color === 'amber' ? 'text-amber-600' : 'text-red-600'
                      )}>
                        {product.stock}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-center">
                      <Badge
                        variant={stockStatus.color === 'emerald' ? 'active' : stockStatus.color === 'amber' ? 'low_stock' : 'returned'}
                        size="sm"
                      >
                        {stockStatus.label}
                      </Badge>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <p className="font-semibold text-slate-900">{formatCurrency(product.price * product.stock)}</p>
                      <p className="text-xs text-slate-500">Cost: {formatCurrency((product.costPrice || 0) * product.stock)}</p>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-center gap-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => showToast('Restock dialog opened', 'info')}
                        >
                          <Plus className="w-4 h-4" />
                          Restock
                        </Button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

// ============================================
// TEAM VIEW
// ============================================

function TeamView() {
  const [showAddMember, setShowAddMember] = useState(false);
  const { showToast } = useToast();

  const teamMembers = [
    { id: '1', name: 'Demo Shop Owner', email: 'demo@orderflow.bd', role: 'owner', status: 'active', lastActive: 'Just now' },
    { id: '2', name: 'Rakib Ahmed', email: 'rakib@example.com', role: 'staff', status: 'active', lastActive: '2 hours ago' },
    { id: '3', name: 'Sadika Rahman', email: 'sadika@example.com', role: 'staff', status: 'active', lastActive: '1 day ago' },
    { id: '4', name: 'Tanvir Islam', email: 'tanvir@example.com', role: 'staff', status: 'inactive', lastActive: '5 days ago' },
  ];

  const pendingInvites = [
    { email: 'newstaff@example.com', role: 'staff', invitedOn: '2026-07-05' },
  ];

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Team Management</h1>
          <p className="text-slate-500 mt-0.5">Manage team members and permissions</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="primary" onClick={() => setShowAddMember(true)}>
            <Plus className="w-4 h-4" />
            Invite Member
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="p-4 text-center">
          <p className="text-3xl font-bold text-slate-900">{teamMembers.length}</p>
          <p className="text-sm text-slate-500">Team Members</p>
        </Card>
        <Card className="p-4 text-center">
          <p className="text-3xl font-bold text-emerald-600">{teamMembers.filter(m => m.status === 'active').length}</p>
          <p className="text-sm text-slate-500">Active Now</p>
        </Card>
        <Card className="p-4 text-center">
          <p className="text-3xl font-bold text-amber-600">{pendingInvites.length}</p>
          <p className="text-sm text-slate-500">Pending Invites</p>
        </Card>
      </div>

      {/* Team Members */}
      <Card>
        <div className="p-5 border-b border-slate-200">
          <h2 className="font-semibold text-slate-900">Team Members</h2>
        </div>
        <div className="divide-y divide-slate-100">
          {teamMembers.map((member) => (
            <div key={member.id} className="p-5 flex items-center justify-between hover:bg-slate-50/50">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white font-semibold text-lg">
                  {member.name.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-medium text-slate-900">{member.name}</p>
                    {member.role === 'owner' && (
                      <Badge variant="active" size="xs">
                        <Crown className="w-3 h-3" />
                        Owner
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-slate-500">{member.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <Badge variant={member.status === 'active' ? 'active' : 'returned'} size="sm">
                    {member.status === 'active' ? 'Active' : 'Inactive'}
                  </Badge>
                  <p className="text-xs text-slate-400 mt-1">{member.lastActive}</p>
                </div>
                {member.role !== 'owner' && (
                  <div className="flex items-center gap-1">
                    <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg">
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Pending Invites */}
      {pendingInvites.length > 0 && (
        <Card>
          <div className="p-5 border-b border-slate-200">
            <h2 className="font-semibold text-slate-900">Pending Invitations</h2>
          </div>
          <div className="divide-y divide-slate-100">
            {pendingInvites.map((invite, i) => (
              <div key={i} className="p-5 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">{invite.email}</p>
                    <p className="text-sm text-slate-500">Invited: {formatDate(invite.invitedOn)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">Resend</Button>
                  <Button variant="ghost" size="sm" className="text-red-600">Cancel</Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Roles & Permissions */}
      <Card className="p-6">
        <h2 className="font-semibold text-slate-900 mb-4">Roles & Permissions</h2>
        <div className="space-y-4">
          <div className="p-4 bg-slate-50 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Crown className="w-5 h-5 text-amber-500" />
                <span className="font-medium text-slate-900">Owner</span>
              </div>
              <Badge variant="active" size="xs">1 member</Badge>
            </div>
            <p className="text-sm text-slate-600">Full access to all features including billing, team management, and settings.</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <User className="w-5 h-5 text-emerald-500" />
                <span className="font-medium text-slate-900">Staff</span>
              </div>
              <Badge variant="active" size="xs">{teamMembers.filter(m => m.role === 'staff').length} members</Badge>
            </div>
            <p className="text-sm text-slate-600">Can create and manage orders, products, customers. Limited access to reports and settings.</p>
          </div>
        </div>
      </Card>

      {/* Add Member Modal */}
      <Modal
        isOpen={showAddMember}
        onClose={() => setShowAddMember(false)}
        title="Invite Team Member"
        subtitle="Add a new member to your team"
        footer={
          <>
            <Button variant="outline" onClick={() => setShowAddMember(false)}>Cancel</Button>
            <Button variant="primary" onClick={() => { setShowAddMember(false); showToast('Invitation sent!', 'success'); }}>
              Send Invitation
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <Input label="Email Address" type="email" placeholder="teammate@example.com" />
          <Select label="Role">
            <option value="staff">Staff</option>
            <option value="admin">Admin</option>
          </Select>
          <div className="p-3 bg-slate-50 rounded-lg text-sm text-slate-600">
            An email invitation will be sent to this address. The recipient can accept and join your team immediately.
          </div>
        </div>
      </Modal>
    </div>
  );
}

// ============================================
// HELP & SUPPORT VIEW
// ============================================

function HelpView() {
  const [activeCategory, setActiveCategory] = useState('getting-started');
  const [searchQuery, setSearchQuery] = useState('');
  const { showToast } = useToast();

  const categories = [
    { id: 'getting-started', label: 'Getting Started', icon: Zap },
    { id: 'orders', label: 'Orders & Products', icon: ShoppingBag },
    { id: 'customers', label: 'Customers', icon: Users },
    { id: 'courier', label: 'Courier & Delivery', icon: Truck },
    { id: 'billing', label: 'Billing & Payments', icon: CreditCard },
    { id: 'account', label: 'Account & Settings', icon: Settings },
  ];

  const articles = [
    { title: 'Quick Start Guide', category: 'getting-started', readTime: '5 min', popular: true },
    { title: 'Creating Your First Order', category: 'getting-started', readTime: '3 min', popular: true },
    { title: 'Adding Products to Catalog', category: 'getting-started', readTime: '4 min' },
    { title: 'Managing Order Status', category: 'orders', readTime: '5 min', popular: true },
    { title: 'Bulk Order Creation', category: 'orders', readTime: '6 min' },
    { title: 'Product Variants & Pricing', category: 'orders', readTime: '7 min' },
    { title: 'Customer Database Features', category: 'customers', readTime: '4 min' },
    { title: 'VIP Customer Management', category: 'customers', readTime: '3 min' },
    { title: 'Setting Up Courier Integration', category: 'courier', readTime: '8 min', popular: true },
    { title: 'Tracking Code Management', category: 'courier', readTime: '4 min' },
    { title: 'Understanding Your Bill', category: 'billing', readTime: '5 min' },
    { title: 'Upgrading Your Plan', category: 'billing', readTime: '3 min' },
    { title: 'Team Member Permissions', category: 'account', readTime: '4 min' },
    { title: 'Security Settings', category: 'account', readTime: '6 min' },
  ];

  const popularArticles = articles.filter(a => a.popular);
  const filteredArticles = searchQuery
    ? articles.filter(a => a.title.toLowerCase().includes(searchQuery.toLowerCase()))
    : articles.filter(a => a.category === activeCategory);

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold text-slate-900">Help & Support</h1>
        <p className="mt-2 text-slate-500">Find answers, get help, and learn how to use OrderFlow BD</p>

        {/* Search */}
        <div className="mt-6 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search for help articles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border border-slate-200 rounded-xl text-base focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
          />
        </div>
      </div>

      {/* Popular Articles */}
      {!searchQuery && (
        <Card className="p-6">
          <h2 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
            <Star className="w-5 h-5 text-amber-500" />
            Popular Articles
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {popularArticles.map((article, i) => (
              <button
                key={i}
                className="p-4 rounded-lg bg-slate-50 hover:bg-emerald-50 hover:border-emerald-200 border border-slate-200 text-left transition-all"
              >
                <p className="font-medium text-slate-900">{article.title}</p>
                <p className="text-xs text-slate-500 mt-1">{article.readTime} read</p>
              </button>
            ))}
          </div>
        </Card>
      )}

      {/* Categories & Articles */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Categories */}
        <div className="lg:col-span-1">
          <Card className="p-4 sticky top-24">
            <h3 className="text-sm font-semibold text-slate-500 uppercase mb-3">Categories</h3>
            <div className="space-y-1">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={cn(
                    'w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                    activeCategory === cat.id
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : 'text-slate-600 hover:bg-slate-50'
                  )}
                >
                  <cat.icon className="w-4 h-4" />
                  {cat.label}
                </button>
              ))}
            </div>
          </Card>
        </div>

        {/* Articles */}
        <div className="lg:col-span-3">
          <Card>
            <div className="p-5 border-b border-slate-200">
              <h2 className="font-semibold text-slate-900">
                {searchQuery ? 'Search Results' : categories.find(c => c.id === activeCategory)?.label}
              </h2>
            </div>
            <div className="divide-y divide-slate-100">
              {filteredArticles.map((article, i) => (
                <button
                  key={i}
                  className="w-full p-5 flex items-center justify-between hover:bg-slate-50/50 transition-colors text-left"
                >
                  <div>
                    <p className="font-medium text-slate-900">{article.title}</p>
                    <p className="text-sm text-slate-500 mt-0.5">{article.readTime} read</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-400" />
                </button>
              ))}
              {filteredArticles.length === 0 && (
                <div className="p-8 text-center text-slate-500">
                  <Info className="w-8 h-8 mx-auto mb-2 text-slate-300" />
                  <p>No articles found for your search.</p>
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>

      {/* Contact Support */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="p-6">
          <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center mb-4">
            <MessageSquare className="w-6 h-6 text-blue-600" />
          </div>
          <h3 className="font-semibold text-slate-900">Live Chat</h3>
          <p className="text-sm text-slate-500 mt-2 mb-4">Chat with our support team in real-time</p>
          <Button variant="outline" className="w-full">Start Chat</Button>
        </Card>
        <Card className="p-6">
          <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center mb-4">
            <Mail className="w-6 h-6 text-emerald-600" />
          </div>
          <h3 className="font-semibold text-slate-900">Email Support</h3>
          <p className="text-sm text-slate-500 mt-2 mb-4">Send us an email and we'll respond within 24 hours</p>
          <Button
            variant="outline"
            className="w-full"
            onClick={() => { navigator.clipboard.writeText('support@orderflow.bd'); showToast('Email copied!', 'success'); }}
          >
            support@orderflow.bd
          </Button>
        </Card>
        <Card className="p-6">
          <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center mb-4">
            <Phone className="w-6 h-6 text-purple-600" />
          </div>
          <h3 className="font-semibold text-slate-900">Phone Support</h3>
          <p className="text-sm text-slate-500 mt-2 mb-4">Available for Pro and Business plan users</p>
          <Button variant="outline" className="w-full">+880 1700-000000</Button>
        </Card>
      </div>

      {/* Video Tutorials */}
      <Card className="p-6">
        <h2 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
          <Play className="w-5 h-5 text-emerald-500" />
          Video Tutorials
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { title: 'Platform Overview', duration: '5:30' },
            { title: 'Creating Orders', duration: '3:45' },
            { title: 'Courier Integration', duration: '7:20' },
            { title: 'Reports & Analytics', duration: '6:15' },
          ].map((video, i) => (
            <div key={i} className="aspect-video bg-slate-100 rounded-lg flex items-center justify-center relative overflow-hidden group cursor-pointer hover:shadow-lg transition-shadow">
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
              <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center z-10 group-hover:scale-110 transition-transform">
                <Play className="w-5 h-5 text-emerald-600 ml-0.5" />
              </div>
              <div className="absolute bottom-2 left-2 right-2 z-10">
                <p className="text-white font-medium text-sm">{video.title}</p>
                <p className="text-white/70 text-xs">{video.duration}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

// ============================================
// SETTINGS VIEW
// ============================================

function SettingsView() {
  const { showToast } = useToast();

  return (
    <div className="space-y-6 pb-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Settings</h1>
        <p className="text-slate-500 mt-0.5">Manage your shop and account</p>
      </div>

      {/* Shop Profile */}
      <Card className="p-6">
        <h2 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
          <Building2 className="w-5 h-5 text-slate-400" />
          Shop Profile
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input label="Shop Name" defaultValue="Demo Shop" />
          <Input label="Phone" defaultValue="01700000000" />
          <Input label="Facebook Page" placeholder="https://facebook.com/your-shop" />
          <Input label="Instagram Page" placeholder="https://instagram.com/your-shop" />
          <Textarea label="Address" rows={2} defaultValue="House 123, Road 4, Dhaka" className="sm:col-span-2" />
        </div>
        <div className="mt-4 flex justify-end">
          <Button variant="primary" onClick={() => showToast('Settings saved!', 'success')}>
            Save Changes
          </Button>
        </div>
      </Card>

      {/* Invoice Settings */}
      <Card className="p-6">
        <h2 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
          <FileText className="w-5 h-5 text-slate-400" />
          Invoice Settings
        </h2>
        <div className="space-y-4">
          <Textarea label="Invoice Footer Note" rows={2} placeholder="Thank you message for customers..." defaultValue="Thank you for shopping with us! For any queries, please contact us with your order number." />
          <Textarea label="Delivery Slip Note" rows={2} placeholder="Instructions for couriers..." />
        </div>
        <div className="mt-4 flex justify-end">
          <Button variant="primary" onClick={() => showToast('Invoice settings saved!', 'success')}>
            Save Settings
          </Button>
        </div>
      </Card>

      {/* Delivery Settings */}
      <Card className="p-6">
        <h2 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
          <Truck className="w-5 h-5 text-slate-400" />
          Delivery Settings
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Input label="Dhaka Delivery Charge" type="number" defaultValue="80" />
          <Input label="Outside Dhaka Charge" type="number" defaultValue="150" />
          <Select label="Default Courier">
            <option>Pathao</option>
            <option>Steadfast</option>
            <option>RedX</option>
          </Select>
        </div>
        <div className="mt-4 flex justify-end">
          <Button variant="primary" onClick={() => showToast('Delivery settings saved!', 'success')}>
            Save Settings
          </Button>
        </div>
      </Card>

      {/* Account */}
      <Card className="p-6">
        <h2 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
          <User className="w-5 h-5 text-slate-400" />
          Account Settings
        </h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
            <div>
              <p className="font-medium text-slate-900">Email</p>
              <p className="text-sm text-slate-500">demo@orderflow.bd</p>
            </div>
            <Button variant="outline" size="sm">Change</Button>
          </div>
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
            <div>
              <p className="font-medium text-slate-900">Password</p>
              <p className="text-sm text-slate-500">Last changed 30 days ago</p>
            </div>
            <Button variant="outline" size="sm">Change</Button>
          </div>
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
            <div>
              <p className="font-medium text-slate-900">Two-Factor Authentication</p>
              <p className="text-sm text-slate-500">Add extra security to your account</p>
            </div>
            <Button variant="outline" size="sm">Enable</Button>
          </div>
        </div>
      </Card>

      {/* Notification Settings */}
      <Card className="p-6">
        <h2 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
          <Bell className="w-5 h-5 text-slate-400" />
          Notifications
        </h2>
        <div className="space-y-4">
          {[
            { label: 'New order notifications', desc: 'Get notified when a new order is placed', checked: true },
            { label: 'Delivery updates', desc: 'Receive updates on delivery status changes', checked: true },
            { label: 'Low stock alerts', desc: 'Alert when products are running low', checked: true },
            { label: 'Payment reminders', desc: 'Reminders for pending payments', checked: false },
            { label: 'Marketing emails', desc: 'Updates about new features and tips', checked: false },
          ].map((item, i) => (
            <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
              <div>
                <p className="font-medium text-slate-900">{item.label}</p>
                <p className="text-sm text-slate-500">{item.desc}</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" defaultChecked={item.checked} className="sr-only peer" />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-emerald-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
              </label>
            </div>
          ))}
        </div>
      </Card>

      {/* Danger Zone */}
      <Card className="p-6 border-red-200">
        <h2 className="font-semibold text-red-600 mb-4">Danger Zone</h2>
        <p className="text-sm text-slate-600 mb-4">These actions are irreversible. Please proceed with caution.</p>
        <div className="flex gap-3">
          <Button variant="outline">Export All Data</Button>
          <Button variant="danger">Delete Account</Button>
        </div>
      </Card>
    </div>
  );
}

// ============================================
// NEW ORDER MODAL
// ============================================

function NewOrderModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [step, setStep] = useState(1);
  const [selectedCustomer, setSelectedCustomer] = useState<string | null>(null);
  const [items, setItems] = useState([{ productId: '', qty: 1 }]);
  const { showToast } = useToast();

  const handleAddItem = () => setItems([...items, { productId: '', qty: 1 }]);
  const handleRemoveItem = (index: number) => {
    if (items.length > 1) {
      setItems(items.filter((_, i) => i !== index));
    }
  };

  const handleSubmit = () => {
    onClose();
    setStep(1);
    setSelectedCustomer(null);
    setItems([{ productId: '', qty: 1 }]);
    showToast('Order created successfully!', 'success');
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={() => { onClose(); setStep(1); }}
      title="Create New Order"
      subtitle={`Step ${step} of 3`}
      size="xl"
      footer={
        <div className="flex justify-between w-full">
          <Button
            variant="outline"
            onClick={() => setStep(Math.max(1, step - 1))}
            disabled={step === 1}
          >
            <ChevronLeft className="w-4 h-4" />
            Back
          </Button>
          {step < 3 ? (
            <Button
              variant="primary"
              onClick={() => setStep(step + 1)}
              disabled={(step === 1 && !selectedCustomer) || (step === 2 && items.some(i => !i.productId))}
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </Button>
          ) : (
            <Button variant="primary" onClick={handleSubmit}>
              <Check className="w-4 h-4" />
              Create Order
            </Button>
          )}
        </div>
      }
    >
      {/* Progress */}
      <div className="flex items-center gap-2 mb-6">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center">
            <div className={cn(
              'w-8 h-8 rounded-full flex items-center justify-center font-semibold text-sm',
              step >= s ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-400'
            )}>
              {step > s ? <Check className="w-4 h-4" /> : s}
            </div>
            {s < 3 && (
              <div className={cn(
                'w-12 h-1 mx-1',
                step > s ? 'bg-emerald-500' : 'bg-slate-100'
              )} />
            )}
          </div>
        ))}
      </div>

      {/* Step 1: Customer */}
      {step === 1 && (
        <div className="space-y-4">
          <Input icon={Search} placeholder="Search customers..." />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-80 overflow-y-auto">
            {demoCustomers.map(customer => (
              <button
                key={customer.id}
                onClick={() => setSelectedCustomer(customer.id)}
                className={cn(
                  'p-4 rounded-xl border-2 text-left transition-all',
                  selectedCustomer === customer.id
                    ? 'border-emerald-500 bg-emerald-50'
                    : 'border-slate-200 hover:border-slate-300'
                )}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white font-semibold">
                    {customer.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">{customer.name}</p>
                    <p className="text-sm text-slate-500">{customer.phone}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
          <Button variant="outline" className="w-full">
            <Plus className="w-4 h-4" />
            Add New Customer
          </Button>
        </div>
      )}

      {/* Step 2: Products */}
      {step === 2 && (
        <div className="space-y-4">
          {items.map((item, index) => {
            const product = demoProducts.find(p => p.id === item.productId);
            return (
              <div key={index} className="flex gap-3 items-start">
                <div className="flex-1">
                  <Select
                    value={item.productId}
                    onChange={(e) => {
                      const newItems = [...items];
                      newItems[index].productId = e.target.value;
                      setItems(newItems);
                    }}
                  >
                    <option value="">Select product</option>
                    {demoProducts.map(p => (
                      <option key={p.id} value={p.id}>
                        {p.name} - {formatCurrency(p.price)}
                      </option>
                    ))}
                  </Select>
                </div>
                <Input
                  type="number"
                  min="1"
                  value={item.qty}
                  onChange={(e) => {
                    const newItems = [...items];
                    newItems[index].qty = parseInt(e.target.value) || 1;
                    setItems(newItems);
                  }}
                  className="w-20"
                />
                {product && (
                  <div className="flex items-center gap-2 px-3 py-2 bg-slate-50 rounded-lg text-sm">
                    <span className="font-medium text-slate-900">{formatCurrency(product.price * item.qty)}</span>
                  </div>
                )}
                {items.length > 1 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleRemoveItem(index)}
                    className="text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                )}
              </div>
            );
          })}
          <Button variant="outline" onClick={handleAddItem} className="w-full">
            <Plus className="w-4 h-4" />
            Add Another Item
          </Button>
        </div>
      )}

      {/* Step 3: Details */}
      {step === 3 && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input label="Delivery Charge" type="number" defaultValue="80" />
            <Input label="Discount" type="number" defaultValue="0" />
            <Select label="Payment Status">
              {paymentStatusOptions.map(p => <option key={p.value} value={p.value}>{p.label}</option>)}
            </Select>
            <Select label="Order Status">
              {orderStatusOptions.slice(0, 3).map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
            </Select>
            <Select label="Courier">
              <option value="">Select courier</option>
              {courierOptions.map(c => <option key={c} value={c}>{c}</option>)}
            </Select>
            <Input label="Tracking Code" placeholder="Optional" />
          </div>
          <Textarea label="Customer Note" rows={2} placeholder="Special instructions from customer..." />
          <Textarea label="Internal Note" rows={2} placeholder="Private notes (not visible to customer)..." />
        </div>
      )}
    </Modal>
  );
}

// ============================================
// AUTH PAGE
// ============================================

function AuthPage({ mode, onToggleMode, onSuccess }: { mode: 'signin' | 'signup'; onToggleMode: () => void; onSuccess: () => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showForgotPassword, setShowForgotPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (mode === 'signup') {
        const { error: signUpError } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { full_name: fullName, phone } },
        });
        if (signUpError) throw signUpError;

        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          await supabase.from('profiles').insert({
            id: user.id,
            full_name: fullName,
            phone,
            role: 'seller_admin',
          });
        }
      } else {
        const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
        if (signInError) throw signInError;
      }
      onSuccess();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-emerald-50/30 to-teal-50/40 p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center mx-auto shadow-xl shadow-emerald-500/25">
            <ShoppingBag className="w-8 h-8 text-white" />
          </div>
          <h1 className="mt-6 text-2xl font-bold text-slate-900">OrderFlow BD</h1>
          <p className="mt-1 text-slate-500">
            {mode === 'signin' ? 'Sign in to your dashboard' : 'Create your free account'}
          </p>
        </div>

        {/* Form */}
        <Card className="p-8">
          {showForgotPassword ? (
            <div className="space-y-4">
              <p className="text-sm text-slate-600">Enter your email and we'll send you a reset link.</p>
              <Input label="Email" type="email" placeholder="you@example.com" />
              <Button variant="primary" className="w-full" onClick={() => setShowForgotPassword(false)}>
                Send Reset Link
              </Button>
              <button
                onClick={() => setShowForgotPassword(false)}
                className="w-full text-sm text-slate-500 hover:text-slate-700"
              >
                Back to sign in
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'signup' && (
                <>
                  <Input label="Full Name" placeholder="Your full name" value={fullName} onChange={(e) => setFullName(e.target.value)} required />
                  <Input label="Phone" placeholder="01XXXXXXXXX" value={phone} onChange={(e) => setPhone(e.target.value)} required />
                </>
              )}
              <Input label="Email" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
              <Input label="Password" type="password" placeholder="********" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} />

              {error && (
                <div className="p-3 rounded-lg bg-red-50 text-red-700 text-sm flex items-center gap-2">
                  <AlertCircle className="w-4 h-4" />
                  {error}
                </div>
              )}

              <Button type="submit" className="w-full" loading={loading}>
                {mode === 'signin' ? 'Sign In' : 'Create Account'}
              </Button>

              {mode === 'signin' && (
                <button
                  type="button"
                  onClick={() => setShowForgotPassword(true)}
                  className="w-full text-sm text-emerald-600 hover:text-emerald-700 font-medium"
                >
                  Forgot password?
                </button>
              )}
            </form>
          )}

          {!showForgotPassword && (
            <div className="mt-6 text-center text-sm text-slate-600">
              {mode === 'signin' ? (
                <>Don't have an account? <button onClick={onToggleMode} className="text-emerald-600 font-semibold hover:underline">Sign up</button></>
              ) : (
                <>Already have an account? <button onClick={onToggleMode} className="text-emerald-600 font-semibold hover:underline">Sign in</button></>
              )}
            </div>
          )}
        </Card>

        <p className="mt-4 text-center text-xs text-slate-400">
          By continuing, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </div>
  );
}

// ============================================
// LANDING PAGE - ENHANCED
// ============================================

function LandingPage({ onGetStarted }: { onGetStarted: () => void }) {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const stats = [
    { label: 'Active Sellers', value: '2,500+' },
    { label: 'Orders Managed', value: '1.2M+' },
    { label: 'Districts Covered', value: '64' },
    { label: 'User Satisfaction', value: '99.2%' },
  ];

  const testimonials = [
    { name: 'Fatema Akter', role: 'Hijab Seller, Dhaka', image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100', quote: 'OrderFlow BD changed my business. I used to manage orders in a notebook - now I have everything organized, from customer details to delivery tracking.' },
    { name: 'Rakib Hassan', role: 'Fashion Store Owner, Chattogram', image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100', quote: 'The courier export feature saves me hours every week. Pathao and Steadfast integration is seamless. Best investment for my Facebook shop.' },
    { name: 'Nasreen Begum', role: 'Three Piece Seller, Sylhet', image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100', quote: 'Finally, an app made for Bangladeshi sellers! COD tracking, delivery status, and profit calculations - everything I need in one place.' },
  ];

  const integrations = [
    { name: 'Pathao', logo: '🛵', desc: 'Courier Integration' },
    { name: 'Steadfast', logo: '📦', desc: 'Courier Integration' },
    { name: 'RedX', logo: '🚚', desc: 'Courier Integration' },
    { name: 'bKash', logo: '💳', desc: 'Payment Gateway' },
    { name: 'Nagad', logo: '📱', desc: 'Mobile Banking' },
    { name: 'Facebook', logo: '📘', desc: 'Social Commerce' },
  ];

  const faqs = [
    { q: 'How does the free trial work?', a: 'You get full access to all Pro features for 14 days. No credit card required. After the trial, you can continue with the free Starter plan or upgrade to Pro.' },
    { q: 'Can I export my data if I decide to leave?', a: 'Yes! You can export all your orders, customers, and products data anytime in CSV format. Your data belongs to you.' },
    { q: 'Do you support all districts in Bangladesh?', a: 'Yes! OrderFlow BD works with all 64 districts. We integrate with major couriers who deliver nationwide.' },
    { q: 'Is my data secure?', a: 'Absolutely. We use bank-level encryption, daily backups, and your data is stored on secure servers. We never share your customer information.' },
    { q: 'Can I add my staff members?', a: 'On the Business plan, you can add unlimited staff accounts with different permission levels.' },
    { q: 'What payment methods do you accept?', a: 'We accept bKash, Nagad, bank transfer, and credit/debit cards. All payments are processed securely.' },
  ];

  const howItWorks = [
    { step: '01', title: 'Sign Up Free', desc: 'Create your account in 30 seconds. No credit card needed for the free trial.', icon: User },
    { step: '02', title: 'Add Products', desc: 'Import or add your products with photos, prices, and stock quantities.', icon: Package },
    { step: '03', title: 'Start Taking Orders', desc: 'Create orders manually or import from your Facebook/Instagram messages.', icon: ShoppingBag },
    { step: '04', title: 'Ship & Track', desc: 'Export orders to couriers, print labels, and track deliveries to completion.', icon: Truck },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-lg border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/25">
              <ShoppingBag className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl text-slate-900">OrderFlow BD</span>
          </div>
          <nav className="hidden lg:flex items-center gap-8">
            <a href="#features" className="text-sm text-slate-600 hover:text-emerald-600 font-medium transition-colors">Features</a>
            <a href="#how-it-works" className="text-sm text-slate-600 hover:text-emerald-600 font-medium transition-colors">How It Works</a>
            <a href="#pricing" className="text-sm text-slate-600 hover:text-emerald-600 font-medium transition-colors">Pricing</a>
            <a href="#testimonials" className="text-sm text-slate-600 hover:text-emerald-600 font-medium transition-colors">Reviews</a>
            <a href="#faq" className="text-sm text-slate-600 hover:text-emerald-600 font-medium transition-colors">FAQ</a>
          </nav>
          <div className="flex items-center gap-3">
            <Button variant="ghost" onClick={onGetStarted} className="hidden sm:inline-flex">Sign In</Button>
            <Button variant="primary" onClick={onGetStarted}>Start Free</Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-emerald-50/30 to-teal-50/40">
        <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, #10b981 1px, transparent 0)", backgroundSize: '40px 40px' }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 text-emerald-700 text-sm font-medium mb-6 border border-emerald-200">
                <Sparkles className="w-4 h-4" />
                #1 Order Management App in Bangladesh
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-5xl font-bold text-slate-900 leading-tight">
                Stop Losing Orders.<br />
                <span className="text-emerald-600">Start Growing Sales.</span>
              </h1>
              <p className="mt-6 text-lg text-slate-600 max-w-xl">
                The complete order management system for Bangladeshi Facebook & Instagram sellers.
                Track orders, manage customers, print invoices, and ship with couriers - all in one beautiful dashboard.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row items-center gap-4">
                <Button variant="primary" size="lg" onClick={onGetStarted} className="w-full sm:w-auto shadow-lg shadow-emerald-500/25 hover:shadow-xl hover:shadow-emerald-500/30">
                  Start Free - No Credit Card
                  <ArrowRight className="w-5 h-5" />
                </Button>
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  <Play className="w-5 h-5" />
                  Watch 2-min Demo
                </Button>
              </div>
              <div className="mt-8 flex items-center justify-center lg:justify-start gap-6 text-sm text-slate-500">
                <div className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-emerald-500" />
                  Free 14-day trial
                </div>
                <div className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-emerald-500" />
                  No setup fees
                </div>
                <div className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-emerald-500" />
                  Cancel anytime
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="relative bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
                <div className="bg-gradient-to-r from-emerald-500 to-teal-500 px-5 py-3 flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-amber-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                  <span className="ml-4 text-white text-sm font-medium">OrderFlow BD Dashboard</span>
                </div>
                <div className="p-4 bg-slate-50">
                  <div className="grid grid-cols-4 gap-3 mb-4">
                    {[
                      { label: 'Total Orders', value: '156', color: 'emerald', icon: ShoppingBag },
                      { label: 'Revenue', value: '৳45.2K', color: 'blue', icon: DollarSign },
                      { label: 'Customers', value: '89', color: 'purple', icon: Users },
                      { label: 'Products', value: '32', color: 'amber', icon: Package },
                    ].map((stat, i) => (
                      <div key={i} className="bg-white p-3 rounded-lg shadow-sm border border-slate-100">
                        <p className="text-xs text-slate-500">{stat.label}</p>
                        <p className="text-lg font-bold text-slate-900">{stat.value}</p>
                      </div>
                    ))}
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-100 mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-slate-700">Recent Orders</span>
                      <span className="text-xs text-emerald-600">View All</span>
                    </div>
                    <div className="space-y-2">
                      {[
                        { id: 'OFBD-1032', customer: 'Sadia Islam', amount: '৳1,330' },
                        { id: 'OFBD-1031', customer: 'Rafiq Hasan', amount: '৳910' },
                        { id: 'OFBD-1030', customer: 'Nusrat Jahan', amount: '৳1,950' },
                      ].map((order, i) => (
                        <div key={i} className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0">
                          <div className="flex items-center gap-2">
                            <div className="w-7 h-7 rounded-full bg-emerald-100 flex items-center justify-center text-xs font-semibold text-emerald-700">{order.customer[0]}</div>
                            <div>
                              <p className="text-sm font-medium text-slate-900">{order.customer}</p>
                              <p className="text-xs text-slate-500">{order.id}</p>
                            </div>
                          </div>
                          <span className="text-sm font-semibold text-emerald-600">{order.amount}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 bg-emerald-500 text-white px-4 py-2 rounded-lg shadow-lg flex items-center gap-2">
                <CheckCircle className="w-5 h-5" />
                <span className="font-medium">Order Delivered!</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="bg-gradient-to-r from-emerald-600 to-teal-600 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {stats.map((stat, i) => (
              <div key={i}>
                <p className="text-3xl font-bold text-white">{stat.value}</p>
                <p className="text-emerald-100 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Integrations */}
      <section className="py-12 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-slate-500 mb-6">Integrated with services you already use</p>
          <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-12">
            {integrations.map((int, i) => (
              <div key={i} className="flex items-center gap-2 text-slate-400 hover:text-slate-600 transition-colors">
                <span className="text-2xl">{int.logo}</span>
                <span className="font-medium">{int.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-sm font-medium mb-4">
              <Zap className="w-4 h-4" />
              Get Started in Minutes
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">How OrderFlow BD Works</h2>
            <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
              From signup to shipping in 4 simple steps. No technical knowledge required.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {howItWorks.map((item, i) => (
              <div key={i} className="relative">
                {i < howItWorks.length - 1 && (
                  <div className="hidden lg:block absolute top-12 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-emerald-300 to-emerald-100" />
                )}
                <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 hover:shadow-lg hover:border-emerald-200 transition-all group">
                  <div className="w-14 h-14 rounded-xl bg-emerald-100 flex items-center justify-center mb-4 group-hover:bg-emerald-200 transition-colors">
                    <item.icon className="w-7 h-7 text-emerald-600" />
                  </div>
                  <span className="text-emerald-600 font-bold text-sm">{item.step}</span>
                  <h3 className="text-lg font-semibold text-slate-900 mt-1">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-500">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">Everything You Need to Grow</h2>
            <p className="mt-4 text-slate-600">All the tools to manage your social commerce business</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: ShoppingBag, title: 'Smart Order Entry', desc: 'Create orders in seconds with auto-complete customer search, product selection, and price calculation.', color: 'emerald' },
              { icon: Users, title: 'Customer Database', desc: 'Complete customer profiles with order history, lifetime value, VIP badges, and delivery preferences.', color: 'blue' },
              { icon: DollarSign, title: 'Payment Tracking', desc: 'COD, advance, full payment, and due tracking with automatic reminders and payment history.', color: 'amber' },
              { icon: Truck, title: 'Courier Integration', desc: 'One-click export to Pathao, Steadfast, RedX. Auto tracking code generation and status updates.', color: 'purple' },
              { icon: FileText, title: 'Invoice & Labels', desc: 'Professional invoices with your branding. Courier-ready delivery slips with COD amounts printed.', color: 'rose' },
              { icon: BarChart3, title: 'Sales Analytics', desc: 'Daily, weekly, monthly reports. Best-selling products, customer insights, and profit tracking.', color: 'cyan' },
              { icon: Package, title: 'Inventory Management', desc: 'Stock tracking with low-stock alerts. Cost prices and profit margins for each product.', color: 'indigo' },
              { icon: Tag, title: 'Discount Codes', desc: 'Create and manage promotional codes. Percentage or fixed discounts with usage tracking.', color: 'pink' },
              { icon: Bell, title: 'Smart Notifications', desc: 'Get alerts for new orders, low stock, delivery updates, and payment reminders via email or SMS.', color: 'orange' },
            ].map((item, i) => (
              <div key={i} className="p-6 rounded-xl bg-white border border-slate-200 hover:shadow-lg hover:border-emerald-200 transition-all group">
                <div className={cn(
                  'w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors',
                  item.color === 'emerald' ? 'bg-emerald-100 group-hover:bg-emerald-200' :
                  item.color === 'blue' ? 'bg-blue-100 group-hover:bg-blue-200' :
                  item.color === 'amber' ? 'bg-amber-100 group-hover:bg-amber-200' :
                  item.color === 'purple' ? 'bg-purple-100 group-hover:bg-purple-200' :
                  item.color === 'rose' ? 'bg-rose-100 group-hover:bg-rose-200' :
                  item.color === 'cyan' ? 'bg-cyan-100 group-hover:bg-cyan-200' :
                  item.color === 'indigo' ? 'bg-indigo-100 group-hover:bg-indigo-200' :
                  item.color === 'pink' ? 'bg-pink-100 group-hover:bg-pink-200' :
                  'bg-orange-100 group-hover:bg-orange-200'
                )}>
                  <item.icon className={cn(
                    'w-6 h-6',
                    item.color === 'emerald' ? 'text-emerald-600' :
                    item.color === 'blue' ? 'text-blue-600' :
                    item.color === 'amber' ? 'text-amber-600' :
                    item.color === 'purple' ? 'text-purple-600' :
                    item.color === 'rose' ? 'text-rose-600' :
                    item.color === 'cyan' ? 'text-cyan-600' :
                    item.color === 'indigo' ? 'text-indigo-600' :
                    item.color === 'pink' ? 'text-pink-600' :
                    'text-orange-600'
                  )} />
                </div>
                <h3 className="font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">Loved by Sellers Across Bangladesh</h2>
            <p className="mt-4 text-slate-600">Join 2,500+ successful sellers using OrderFlow BD</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-slate-50 rounded-2xl p-6 border border-slate-100 hover:shadow-lg transition-all">
                <div className="flex items-center gap-1 mb-4">
                  {[1,2,3,4,5].map(star => <Star key={star} className="w-5 h-5 text-amber-400 fill-amber-400" />)}
                </div>
                <p className="text-slate-700 italic mb-6">"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-emerald-200">
                    <img src={t.image} alt={t.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">{t.name}</p>
                    <p className="text-sm text-slate-500">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">Simple, Transparent Pricing</h2>
            <p className="mt-4 text-slate-600">No hidden fees. Cancel anytime.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              { name: 'Starter', price: 'Free', period: '', orders: '30 orders/month', features: ['Basic dashboard', 'Manual order entry', 'Invoice printing', 'Up to 10 products', 'Email support'], cta: 'Start Free', featured: false },
              { name: 'Pro', price: '৳499', period: '/month', orders: '500 orders/month', features: ['Everything in Starter', 'Unlimited products', 'Courier export (5 services)', 'Sales reports & analytics', 'Priority support', 'SMS notifications', 'Discount codes'], cta: 'Start 14-Day Trial', featured: true },
              { name: 'Business', price: '৳999', period: '/month', orders: 'Unlimited orders', features: ['Everything in Pro', 'Unlimited staff accounts', 'Advanced reports', 'API access', 'Custom invoice branding', 'Dedicated support', 'Priority feature requests'], cta: 'Contact Sales', featured: false },
            ].map((plan, i) => (
              <div
                key={i}
                className={cn(
                  'rounded-2xl p-8 transition-all relative',
                  plan.featured
                    ? 'bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-xl scale-105 z-10'
                    : 'bg-white border border-slate-200 hover:border-emerald-300 hover:shadow-lg'
                )}
              >
                {plan.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-amber-400 text-amber-900 text-xs font-bold rounded-full">
                    MOST POPULAR
                  </div>
                )}
                <div className={cn(
                  'inline-block px-3 py-1 rounded-full text-xs font-semibold mb-4',
                  plan.featured ? 'bg-white/20 text-white' : 'bg-emerald-100 text-emerald-700'
                )}>
                  {plan.name}
                </div>
                <div className="mb-6">
                  <span className={cn('text-4xl font-bold', plan.featured ? 'text-white' : 'text-slate-900')}>
                    {plan.price}
                  </span>
                  {plan.period && <span className={plan.featured ? 'text-emerald-200' : 'text-slate-500'}>{plan.period}</span>}
                </div>
                <p className={cn('text-sm mb-6', plan.featured ? 'text-emerald-200' : 'text-slate-500')}>
                  {plan.orders}
                </p>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm">
                      <CheckCircle className={cn('w-5 h-5 flex-shrink-0', plan.featured ? 'text-white' : 'text-emerald-500')} />
                      <span className={plan.featured ? 'text-white' : 'text-slate-700'}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  className="w-full"
                  variant={plan.featured ? 'primary' : 'outline'}
                  onClick={onGetStarted}
                >
                  {plan.cta}
                </Button>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-slate-500 mt-8">
            All plans include 14-day free trial. No credit card required.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">Frequently Asked Questions</h2>
            <p className="mt-4 text-slate-600">Everything you need to know about OrderFlow BD</p>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="border border-slate-200 rounded-xl overflow-hidden hover:border-emerald-300 transition-colors">
                <button
                  className="w-full px-6 py-4 text-left flex items-center justify-between bg-white hover:bg-slate-50 transition-colors"
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                >
                  <span className="font-medium text-slate-900">{faq.q}</span>
                  <ChevronDown className={cn('w-5 h-5 text-slate-400 transition-transform', activeFaq === i && 'rotate-180')} />
                </button>
                {activeFaq === i && (
                  <div className="px-6 py-4 bg-slate-50 border-t border-slate-100">
                    <p className="text-slate-600">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-emerald-600 to-teal-700 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)", backgroundSize: '30px 30px' }} />
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8 relative">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Ready to Grow Your Business?</h2>
          <p className="mt-4 text-emerald-100 text-lg">Join 2,500+ Bangladeshi sellers who trust OrderFlow BD</p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              className="bg-white text-emerald-600 hover:bg-emerald-50 shadow-lg px-8"
              size="lg"
              onClick={onGetStarted}
            >
              Start Your Free Trial
              <ArrowRight className="w-5 h-5" />
            </Button>
            <Button
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10"
              size="lg"
            >
              Contact Sales
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center">
                  <ShoppingBag className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold text-xl text-white">OrderFlow BD</span>
              </div>
              <p className="text-sm text-slate-400">
                The #1 order management app for Bangladeshi social commerce sellers.
              </p>
              <div className="flex items-center gap-3 mt-4">
                <a href="#" className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-slate-700 flex items-center justify-center transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-slate-700 flex items-center justify-center transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Product</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Integrations</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">API</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-emerald-400 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Support</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Status</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-slate-400">© 2026 OrderFlow BD. All rights reserved. Made with love in Bangladesh.</p>
            <div className="flex items-center gap-4 text-sm text-slate-400">
              <span>bn</span>
              <span>English</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Play icon
function Play({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

// ============================================
// MAIN APP COMPONENT
// ============================================

function AppContent() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentView, setCurrentView] = useState('dashboard');
  const [showNewOrderModal, setShowNewOrderModal] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showLanding, setShowLanding] = useState(true);
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => {
      setIsAuthenticated(event === 'SIGNED_IN');
    });

    supabase.auth.getSession().then(({ data: { session } }) => {
      setIsAuthenticated(!!session);
    });

    return () => subscription.unsubscribe();
  }, []);

  if (showLanding) {
    return <LandingPage onGetStarted={() => setShowLanding(false)} />;
  }

  if (!isAuthenticated) {
    return (
      <AuthPage
        mode={authMode}
        onToggleMode={() => setAuthMode(authMode === 'signin' ? 'signup' : 'signin')}
        onSuccess={() => setIsAuthenticated(true)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/50 flex">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        currentView={currentView}
        setCurrentView={setCurrentView}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <Topbar
          onMenuClick={() => setSidebarOpen(true)}
          onNewOrder={() => setShowNewOrderModal(true)}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          {currentView === 'dashboard' && (
            <DashboardView
              onNewOrder={() => setShowNewOrderModal(true)}
              onNavigate={setCurrentView}
            />
          )}
          {currentView === 'orders' && !selectedOrderId && (
            <OrdersView
              onSelectOrder={setSelectedOrderId}
              onNewOrder={() => setShowNewOrderModal(true)}
            />
          )}
          {currentView === 'orders' && selectedOrderId && (
            <OrderDetailView orderId={selectedOrderId} onBack={() => setSelectedOrderId(null)} />
          )}
          {currentView === 'products' && <ProductsView />}
          {currentView === 'customers' && <CustomersView />}
          {currentView === 'reports' && <ReportsView />}
          {currentView === 'analytics' && <AnalyticsView />}
          {currentView === 'inventory' && <InventoryView />}
          {currentView === 'print' && <PrintDocumentsView />}
          {currentView === 'courier' && <CourierExportView />}
          {currentView === 'team' && <TeamView />}
          {currentView === 'help' && <HelpView />}
          {currentView === 'settings' && <SettingsView />}
          {currentView === 'discounts' && <DiscountsView />}
        </main>
      </div>

      <NewOrderModal isOpen={showNewOrderModal} onClose={() => setShowNewOrderModal(false)} />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ToastProvider>
          <Routes>
            <Route path="*" element={<AppContent />} />
          </Routes>
        </ToastProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
