import { useRef, useState } from "react"
import Input from "../shared/Input";
import FormResult from "../shared/FormResult";

const Form = () => {
    const input = useRef<number>(0);
    const textarea = useRef<number>(0);
    const checkbox = useRef<number>(0);
    const [clicked, setClicked] = useState(false);
    function reset() {
        input.current = 0;
        textarea.current = 0;
        checkbox.current = 0;
        setClicked(false);
    }
    return (
        <div className="form-block">
            {
                clicked === false ?
                    <>
                        <form className="form-options">
                            <div>
                                <label htmlFor="input">Input</label>
                                <Input name="number" ref={input} />
                            </div>

                            <div>
                                <label htmlFor="textarea">Textarea</label>
                                <Input name="textarea" ref={textarea} />
                            </div>

                            <div>
                                <label htmlFor="checkbox">Checkbox</label>
                                <Input name="checkbox" ref={checkbox} />
                            </div>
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
                            onClick={() => reset()}
                        >
                            Go back
                        </button>
                    </>

            }
        </div>)

}

export default Form;
