import { Download, FileJson2, QrCode, Star, StarOff } from 'lucide-react';
import React from 'react';
import { ButtonGroup } from 'react-bootstrap';
import IconButton from './IconButton';
import CopyButton from './CopyButton';
import { VersionDto } from '@project/contract';

interface Props {
    version: VersionDto,
    onCurrentChange: (versionId: number, isCurrent: boolean) => void
}

const FileActionsButtonGroup: React.FC<Props> = ({ version, onCurrentChange }) => {
    const openInNewTab = (url: string) => {
        window.open(url, '_blank');
    };

    return (
        <ButtonGroup size="sm" className="d-flex flex-nowrap align-items-center">
            <IconButton
                icon={version.isCurrent ? StarOff : Star}
                onClick={() => onCurrentChange(version.id, !version.isCurrent)}
                tooltipText={version.isCurrent ? 'Сделать неактуальной' : 'Сделать актуальной'}
                confirmModal={{ message: `Вы точно хотите сделать версию ${version.isCurrent && 'не'}актуальной?` }}
            />
            <IconButton onClick={() => openInNewTab(`/versions/${version.id}/download`)} tooltipText="Скачать файл" icon={Download} />
            <IconButton onClick={() => openInNewTab(`/versions/${version.id}/qr`)} tooltipText="Открыть QR-код" icon={QrCode} />
            <CopyButton data={version.downloadUrl} tooltipText="Скопировать ссылку на скачивание" />
            {/* FIXME: URL */}
            <IconButton icon={FileJson2}
                onClick={() => {
                    const url = `http://localhost:8080/api/json/${version.projectName}/${version.deviceName}/${version.env}/${version.lang}/${version.version}`
                    console.log('-----', url)
                    openInNewTab(url)
                }}
                tooltipText="Открыть JSON"
            />
        </ButtonGroup>
    );
};

export default FileActionsButtonGroup;
