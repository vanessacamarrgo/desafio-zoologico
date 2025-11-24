
CREATE TABLE Animais (
    id INT PRIMARY KEY IDENTITY(1,1),
    nome NVARCHAR(100) NOT NULL,
    descricao NVARCHAR(500),
    dataNascimento DATE,
    especie NVARCHAR(100) NOT NULL,
    habitat NVARCHAR(100),
    paisOrigem NVARCHAR(100)
);


CREATE TABLE Cuidados (
    id INT PRIMARY KEY IDENTITY(1,1),
    nome NVARCHAR(100) NOT NULL,
    descricao NVARCHAR(500),
    frequencia NVARCHAR(50) NOT NULL
);