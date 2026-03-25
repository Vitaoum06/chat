CREATE DATABASE chatbot;

USE chatbot;

CREATE TABLE mensagens (
    id INT AUTO_INCREMENT PRIMARY KEY,
    session_id VARCHAR(100),
    usuario TEXT,
    bot TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
