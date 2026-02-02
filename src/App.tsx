import type { ChangeEvent } from 'react';
import { Header } from './components/Header';
import { Input } from './components/Inputs';
import { Result } from './components/Result';
import { UserInput } from './components/UserInput';
import useInvestment from './hooks/useInvestment';

interface InputsChildrenProps {
    changeConfig: (event: React.ChangeEvent<HTMLInputElement>) => void;
    config: {
        initialInvestment: number;
        annualInvestment: number;
        expectedReturn: number;
        duration: number;
    };
}
function InputsChildren({ changeConfig, config }: InputsChildrenProps) {
    return (
        <>
            <div className="input-group">
                <Input
                    changeConfig={changeConfig}
                    label="Initial investment"
                    configKey="initialInvestment"
                    value={config.initialInvestment}
                />
                <Input
                    changeConfig={changeConfig}
                    label="Annual investment"
                    configKey="annualInvestment"
                    value={config.annualInvestment}
                />
            </div>
            <div className="input-group">
                <Input
                    changeConfig={changeConfig}
                    label="Expected return"
                    configKey="expectedReturn"
                    value={config.expectedReturn}
                />
                <Input
                    changeConfig={changeConfig}
                    label="Duration"
                    configKey="duration"
                    value={config.duration}
                />
            </div>
        </>
    );
}

function App() {
    const { annualData, setInvestmentConfig, config } = useInvestment();
    const changeConfig = (event: ChangeEvent<HTMLInputElement>) => {
        const data = event.target.dataset.config;
        if (data && !isNaN(Number(event.target.value))) {
            setInvestmentConfig({
                [data]: Math.abs(Number(event.target.value)),
            });
        }
    };
    return (
        <div>
            <Header />
            <UserInput
                InputsChildren={() => (
                    <InputsChildren
                        changeConfig={changeConfig}
                        config={config}
                    />
                )}
            />
            <Result annualData={annualData} />
        </div>
    );
}

export default App;
