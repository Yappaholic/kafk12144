interface inputProps {
    name: string;
    ref: React.RefObject<number>

}

const Input = ({ name, ref }: inputProps) => {
    return (
        <input
            type="number"
            name={name}
            defaultValue="0"
            min="0"
            onChange={(e) => { ref.current = e.target.valueAsNumber }}
        />
    )
}

export default Input;
