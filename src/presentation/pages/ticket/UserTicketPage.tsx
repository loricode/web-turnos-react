import React from 'react';
import { useNavigate } from 'react-router-dom';

const NUMBERS = [1, 2, 3, 4, 5, 6, 7, 8, 9]

export default function UserTicketPage() {

    const navigate = useNavigate();

    const [identification, setIdentification] = React.useState("");

    const onSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        window.alert(identification);
        navigate("/typeTicket");
    }

    const clickChangeState = (e: React.MouseEvent<HTMLButtonElement>) => {

        const value = e.currentTarget.value;

        if (value === "delete") {
            setIdentification((prev) => prev.slice(0, -1));
            return;
        }

        setIdentification((prev) => prev + value);

    }

    return (
        <>
            <div className='h-screen flex justify-center items-center'>

                <form onSubmit={onSubmit} className='w-full md:w-120 p-2'>

                    <input autoFocus className='w-full text-3xl p-4 border-0 outline-none' type="text" readOnly value={identification} placeholder="Identificación" />

                    <div className='grid grid-cols-3 w-full gap-1.5 p-4 shadow-md inset-shadow-sm'>
                        {
                            NUMBERS.map(item => (
                                <button
                                    type='button'
                                    value={item}
                                    onClick={clickChangeState}
                                    className='text-body cursor-pointer text-xl py-3 border-0 shadow-md flex-auto bg-neutral-primary-soft border border-default bold' key={item}>{item}</button>
                            ))
                        }

                        <button  type='button' onClick={clickChangeState} className='col-start-2 py-3 pt-3 text-xl border-0 shadow-md flex-auto bg-neutral-primary-soft border border-default' key={0} value={0}>0</button>

                        <button  type='button' disabled={identification.length === 0} onClick={clickChangeState} className='col-start-3 py-3 text-xl border-0 shadow-md flex-auto bg-neutral-primary-soft border border-default' key={"clear"} value={'delete'}>{"<-"}</button>

                    </div>

                    <div className='flex justify-end mt-2'>
                        <button type="submit" className='bg-blue-500 px-4 py-2 shadow-sm text-white rounded-sm'>Aceptar</button>
                    </div>

                </form>

            </div>

        </>
    )
}