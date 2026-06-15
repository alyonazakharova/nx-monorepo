import { LucideIcon } from "lucide-react";

interface Props {
    icon: LucideIcon,
    text?: string
}
export default function NoDataInfo({
    icon: Icon,
    text,
}: Props) {
    return (
        <div className="text-center text-white-50 py-5">
            <Icon size={48} className="mb-3 opacity-50" />
            <p>{text ?? 'Пупупусто...'}</p>
        </div>
    );
}