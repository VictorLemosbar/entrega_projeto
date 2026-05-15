class Pet:
    def __init__(self, nome_pet, tipo, raca, idade, cliente_responsavel, id=None):
        self.id = id
        self.nome_pet = nome_pet
        self.tipo = tipo
        self.raca = raca
        self.idade = idade
        self.cliente_responsavel = cliente_responsavel
