import { JSX } from "react";

interface FormResultProps {
    input: number;
    textarea: number;
    checkbox: number;
}
type TInputType = "input" | "textarea" | "checkbox";

function generateInputs(amount: number, inputType: TInputType): Array<JSX.Element> {
    let result: Array<JSX.Element> = [];
    let template = undefined;
    for (let i = 0; i < amount; i++) {
        switch (inputType) {
            case "input":
                template = <input type="text" key={crypto.randomUUID()} />
                break;
            case "textarea":
                template = <textarea key={crypto.randomUUID()}></textarea>
                break;
            case "checkbox":
                template = <input type="checkbox" key={crypto.randomUUID()} />
                break;
        }
        result.push(template);
    }
    return result;
}

const FormResult = ({ input, textarea, checkbox }: FormResultProps) => {
    let inputs = generateInputs(input, "input");
    let textareas = generateInputs(textarea, "textarea");
    let checkboxes = generateInputs(checkbox, "checkbox");
    return (
        <form className="form-options">
            {input > 0 && <p>inputs</p>}
            {inputs}
            {textarea > 0 && <p>textareas</p>}
            {textareas}
            {checkbox > 0 && <p>checkboxes</p>}
            {checkboxes}
        </form>
    )
}

export default FormResult;
