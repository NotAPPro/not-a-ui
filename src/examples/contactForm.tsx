import React, { useState } from "react";
import { Input, TextArea, Checkbox, Button } from "../components";

export const ContactForm: React.FC = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [agree, setAgree] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log({ name, email, message, agree });
        alert("送信完了！");
    };

    return (
        <form className="contact-form" onSubmit={handleSubmit}>
            <Input placeholder="お名前" value={name} onChange={(e) => setName(e.target.value)} />
            <Input
                placeholder="メールアドレス"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
            <TextArea
                placeholder="お問い合わせ内容"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
            />
            <Checkbox
                label="利用規約に同意します"
                checked={agree}
                onChange={(e) => setAgree(e.target.checked)}
            />
            <Button
                type="submit"
                disabled={!agree || !name || !email || !message}
                onClick={() => {}}
                variant="solid"
                color="primary"
                label="送信"
            />
        </form>
    );
};
