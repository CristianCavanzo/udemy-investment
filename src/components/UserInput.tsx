interface UserInputProps {
    InputsChildren: React.FC;
}

function UserInput({ InputsChildren }: UserInputProps) {
    return (
        <section id="user-input">
            <InputsChildren />
        </section>
    );
}

export { UserInput };
