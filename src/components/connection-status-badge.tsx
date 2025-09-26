import { LoaderCircleIcon, WifiIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";

type ConnectionStatus = { status: "connected" | "error" | "disconnected" };

const style = {
  connected: {
    icon: <WifiIcon className="mr-1 h-3 w-3" />,
    text: "Connected",
  },
  error: {
    icon: <LoaderCircleIcon className="mr-1 h-3 w-3 animate-spin" />,
    text: "Connecting",
  },
  disconnected: {
    icon: <LoaderCircleIcon className="mr-1 h-3 w-3 animate-spin" />,
    text: "Connecting",
  },
};

export const ConnectionStatusBadge = ({
  status: connectionStatus,
}: ConnectionStatus) => {
  const status = connectionStatus || "disconnected";

  return (
    <Badge variant="outline">
      {style[status].icon}
      {style[status].text}
    </Badge>
  );
};
