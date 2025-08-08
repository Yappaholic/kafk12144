import { useRef, useState } from "react"
import Input from "../shared/Input";
import FormResult from "../shared/FormResult";

interface FormProps {
    input: number,
    textarea: number,
    checkbox: number,
}

const Form = () => {
    const input = useRef<number>(0);
    const textarea = useRef<number>(0);
    const checkbox = useRef<number>(0);
    const [clicked, setClicked] = useState(false);
    return (
        <div className="form-block">
            {
                clicked === false ?
                    <>
                        <form className="form-options">
                            <label htmlFor="input">Input amount</label>
                            <Input name="number" ref={input} />

                            <label htmlFor="textarea">Textarea amount</label>
                            <Input name="textarea" ref={textarea} />

                            <label htmlFor="checkbox">Checkbox amount</label>
                            <Input name="checkbox" ref={checkbox} />
                        </form>
                        <button
                            type="button"
                            className="button"
                            onClick={() => setClicked(true)}
                        >
                            Build
                        </button>
                    </>
                    :
                    <>
                        <FormResult
                            input={input.current}
                            textarea={textarea.current}
                            checkbox={checkbox.current}
                        />
                        <button
                            type="button"
                            className="button"
                            onClick={() => setClicked(false)}
                        >
                            Go back
                        </button>
                    </>

            }
        </div>)

}

export default Form;
