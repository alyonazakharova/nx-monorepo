import { Copy } from 'lucide-react';
import IconButton from './IconButton';
import CustomTooltip from './CustomTooltip';
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard';

type CopyButtonProps = {
    /**
     * data to copy to clipboard
     */
    data: string;
    tooltipText: string;
    size?: 's';
};

const CopyButton: React.FC<CopyButtonProps> = ({ data, tooltipText, size }) => {
    const { isCopied, copyToClipboard } = useCopyToClipboard(800);

    return (
        <div className="position-relative d-inline-block align-top">
            <IconButton onClick={() => copyToClipboard(data)} tooltipText={tooltipText} icon={Copy} size={size} />
            <CustomTooltip show={isCopied} />
        </div>
    );
};

export default CopyButton;
