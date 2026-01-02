import React from "react";
import { useAuth } from "../authprovider/authprovider";

const FileContext = React.createContext({
    files: []
});

const FileProvider = ({ children, selector }) => {
    const auth = useAuth()

    const [files, setFiles] = React.useState([]);

    React.useEffect(() => {
        if (files.length < 1) {
            fetch(`${auth?.globalUrl?.href}files/${selector}`, {
                method: "GET",
                headers: {
                    accept: "application/json",
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${auth.token}`,
                },
            }).then((res) => res.json()).then(jsn => setFiles(jsn)).catch(err => console.error(err));
        }
    })

    const downloadAction = (fileId, password) => {
        fetch(`${auth?.globalUrl?.href}files/getfile`, {
            method: "POST",
            headers: {
                accept: "application/json",
                "Content-Type": "application/json",
                Authorization: `Bearer ${auth.token}`,
            },
            body: JSON.stringify({
                fileId: fileId,
                password: password,
            }),
        }).then((res) => res.blob()).then(blob => {
            const url = window.URL.createObjectURL(new Blob([blob]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', 'file'); //or any other extension
            document.body.appendChild(link);
            link.click();
            link.parentNode.removeChild(link);
        }).catch(err => console.error(err));
    }

    const deleteAction = (fileId) => {
        fetch(`${auth?.globalUrl?.href}files/${fileId}`, {
            method: "DELETE",
            headers: {
                accept: "application/json",
                "Content-Type": "application/json",
                Authorization: `Bearer ${auth.token}`,
            },
        }).then((res) => {
            if (res.status === 200) {
                setFiles(files.filter(file => file._id !== fileId));
            }
        }).catch(err => console.error(err));
    }

    return (
        <FileContext.Provider value={{ files, downloadAction, deleteAction }}>
            {children}
        </FileContext.Provider>
    );
};

const useFileContext = () => React.useContext(FileContext);


export { FileProvider, useFileContext };
