import React from 'react';
interface Props {
    value: number;
    onChange: (v: number) => void;
}

export default function AdditionalDepth({ value, onChange }: Props) {
    return (
        <div className="flex items-center gap-2 p-2">
            <label className="font-medium">Tiefe:</label>
            <input
                type="range"
                min={1}
                max={5}
                step={1}
                value={value}
                onChange={e => onChange(Number(e.target.value))}
                className="w-48"
            />
            <span>{value}</span>
        </div>
    );
}
