import { Form, Button } from 'react-bootstrap';
import React from 'react';
import { useAuth } from '../../hooks';


export const Upload = () => {
    const [validated, setValidated] = React.useState(false);
    const [values, setValues] = React.useState({});
    const auth = useAuth();

    const handleSubmit = async (event) => {
        const form = event.currentTarget;
        event.preventDefault();
        event.stopPropagation();

        if (form.checkValidity() === false) {
            event.preventDefault();
            event.stopPropagation();
        } else {
            const formData = new FormData();
            formData.append("file", values.file);
            if (values.password) {
                formData.append("password", values.password);
            }
            const uploadFile = await fetch(auth.globalUrl.href + "files/upload", {
                method: "POST",
                headers: {
                    accept: "application/json",
                    Authorization: `Bearer ${auth.token}`,
                },
                body: formData,
            }).then((res) => res.text());
            console.log(uploadFile);
        }

        setValidated(true);
    };

    const handleValues = (event) => {
        const name = event.target.name;
        const value = event.target.value;
        setValues(currentValues => ({ ...currentValues, [name]: value }));
    }
    const handleFiles = (event) => {
        const name = event.target.name;
        const value = event.target.files[0];
        setValues(currentValues => ({ ...currentValues, [name]: value }));
    }

    return (
        <Form noValidate validated={validated} onSubmit={handleSubmit}>
            <Form.Group className="mb-3 py-3 text-start" controlId="formUsername">
                <Form.Label>Archivo (Max 250mb)</Form.Label>
                <Form.Control
                    name="file"
                    onChange={handleFiles}
                    className='flex-fill rounded-pill'
                    type="file"
                    placeholder="Archivo"
                    required />
            </Form.Group>
            <Form.Group className="mb-3 text-start" controlId="formBasicPassword">
                <Form.Label>Contraseña</Form.Label>
                <Form.Control
                    name="password"
                    onChange={handleValues}
                    className="flex-fill rounded-pill"
                    type="password"
                    placeholder=" **********" />
            </Form.Group>
            <Button variant="primary" type="submit" className='my-2'>
                Enviar
            </Button>
        </Form>
    )
}