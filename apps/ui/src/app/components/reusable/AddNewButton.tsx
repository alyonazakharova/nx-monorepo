import { Plus } from "lucide-react";
import AnimatedButton from "./AnimatedButton";

interface Props {
    onClick: () => void
}
export default function AddNewButton({ onClick }: Props) {
    return (
        <AnimatedButton icon={Plus} text="Добавить" onClick={onClick} />
    );
}