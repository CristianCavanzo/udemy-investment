interface InputProps {
    changeConfig: (event: React.ChangeEvent<HTMLInputElement>) => void;
    label: string;
    configKey: string;
    value: number;
}
function Input({ changeConfig, label, configKey, value }: InputProps) {
    return (
        <div>
            <div>
                <label htmlFor="">{label}</label>
                <input
                    data-config={configKey}
                    type="number"
                    onChange={changeConfig}
                    value={value}
                />
            </div>
        </div>
    );
}

export { Input };
