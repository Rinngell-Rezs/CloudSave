import { useContext, createContext, useState } from "react";


const ContentContext = createContext({
    content: 'a',
    setContent: () => { },
});

export const ContentManager = ({ children }) => {
    const [content, setContent] = useState("My Files");

    return (
        <ContentContext.Provider value={{ content, setContent }}>
            {children}
        </ContentContext.Provider>
    );
};

export const useContentManager = () => useContext(ContentContext);

