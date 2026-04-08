import { useState, useContext, useRef } from "react";
import { Button, Form, Alert } from "react-bootstrap";
import { MyContext } from "../context";

const Stage1 = () => {
    const textInput = useRef();
    const context = useContext(MyContext);
    const [error, setError] = useState([false, '']);

    const handleSubmit = (e) => {
        e.preventDefault();
        const value = textInput.current.value;
        const validate = validateInput(value);

        if (validate) {
            setError([false, '']);
            context.addPlayer(value);
            textInput.current.value = '';
        }
    };

    const validateInput = (value) => {
        if (value.trim() === '') {
            setError([true, 'Sorry, you need to add something']);
            return false;
        }
        if (value.trim().length <= 2) {
            setError([true, 'Sorry, you need 3 char at least']);
            return false;
        }
        return true;
    };

    return (
<Form onSubmit={handleSubmit} className="mt-4">
    <Form.Group className="mb-3">
        <Form.Control
            type="text"
            placeholder="Add player name"
            name="player"
            ref={textInput}
        />
    </Form.Group>

    {error[0] ? (
        <Alert variant="danger" className="py-2">
            {error[1]}
        </Alert>
    ) : null}

    <Button className="miani mb-3" variant="primary" type="submit">
        Add Player
    </Button>

    {context.players && context.players.length > 0 ? (
        <>
            <hr className="my-4" />
            <ul className="list-group">
                {context.players.map((player, idx) => (
                    <li 
                        key={idx} 
                        className="list-group-item d-flex justify-content-between align-items-center mb-2 shadow-sm"
                        style={{ borderRadius: '8px' }}
                    >
                        {player}
                        
                        {/* 🖤 Yahan humne text element use kiya hai bina background ke */}
                        <span
                            className="remove-player" 
                            style={{ 
                                cursor: 'pointer', 
                                color: '#d32f2f', /* Sir's Red Color */
                                fontSize: '1.2rem', 
                                fontWeight: 'bold'
                            }}
                            onClick={() => context.removePlayer(idx)}
                        >
                            X
                        </span>
                    </li>
                ))}
            </ul>

            <div 
                className="action_button mt-4"
                onClick={() => context.next()} 
            >
                Next
            </div>
        </>
    ) : null}
</Form>
    );
};

export default Stage1;