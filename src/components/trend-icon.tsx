import { ChevronDownIcon, ChevronUpIcon, MinusIcon } from "lucide-react";

type TrendIconProps = {
  trend: "up" | "down" | "neutral";
};
const trendVariants = {
  up: {
    icon: ChevronUpIcon,
    className: "text-green-600 dark:text-green-400",
  },
  down: {
    icon: ChevronDownIcon,
    className: "text-red-600 dark:text-red-400",
  },
  neutral: {
    icon: MinusIcon,
    className: "text-gray-500",
  },
};

export const TrendIcon = ({ trend }: TrendIconProps) => {
  const currentTrend = trendVariants?.[trend] || trendVariants.neutral;
  return <currentTrend.icon className={currentTrend.className} />;
};
