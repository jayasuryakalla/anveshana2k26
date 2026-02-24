import {
  Music,
  Mic,
  Laptop,
  FileText,
  CircleHelp,
  Projector,
  Gamepad2,
  Camera,
  Image,
  Zap,
  PenTool,
  Map as MapIcon,
  Briefcase,
  TrendingUp,
  Film,
  Flame,
  Calendar,
} from "lucide-react";

export const getEventIcon = (title) => {
  const t = (title || "").toLowerCase();
  const iconStyle = { marginRight: "10px", color: "var(--accent-secondary)" };
  const size = 20;

  if (t.includes("dance")) return <Music size={size} style={iconStyle} />;
  if (t.includes("sing")) return <Mic size={size} style={iconStyle} />;
  if (t.includes("code") || t.includes("hack") || t.includes("bug"))
    return <Laptop size={size} style={iconStyle} />;
  if (t.includes("paper")) return <FileText size={size} style={iconStyle} />;
  if (t.includes("quiz")) return <CircleHelp size={size} style={iconStyle} />;
  if (t.includes("project") || t.includes("expo"))
    return <Projector size={size} style={iconStyle} />;
  if (t.includes("game") || t.includes("play"))
    return <Gamepad2 size={size} style={iconStyle} />;
  if (t.includes("photo")) return <Camera size={size} style={iconStyle} />;
  if (t.includes("poster")) return <Image size={size} style={iconStyle} />;
  if (t.includes("circuit") || t.includes("power"))
    return <Zap size={size} style={iconStyle} />;
  if (t.includes("cad")) return <PenTool size={size} style={iconStyle} />;
  if (t.includes("hunt")) return <MapIcon size={size} style={iconStyle} />;
  if (t.includes("manager")) return <Briefcase size={size} style={iconStyle} />;
  if (t.includes("stock")) return <TrendingUp size={size} style={iconStyle} />;
  if (t.includes("movie")) return <Film size={size} style={iconStyle} />;
  if (t.includes("fire")) return <Flame size={size} style={iconStyle} />;
  return <Calendar size={size} style={iconStyle} />;
};
