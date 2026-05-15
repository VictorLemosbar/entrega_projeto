from flask import Flask, request, jsonify, send_from_directory
from db import get_connection
from mysql.connector import Error

app = Flask(__name__, static_folder='templates', static_url_path='')

@app.route('/')
def index():
    return send_from_directory('templates', 'index.html')

@app.route('/clientes', methods=['POST'])
def criar_cliente():
    try:
        data = request.json

        conexao = get_connection()
        cursor = conexao.cursor()

        sql = """
            INSERT INTO clientes (nome, telefone, email)
            VALUES (%s, %s, %s)
        """

        cursor.execute(sql, (
            data['nome'],
            data.get('telefone'),
            data.get('email')
        ))

        conexao.commit()

        return jsonify({
            "msg": "Cliente criado com sucesso"
        }), 201

    except Error as e:
        return jsonify({
            "erro": str(e)
        }), 500

    finally:
        cursor.close()
        conexao.close()


@app.route('/clientes', methods=['GET'])
def listar_clientes():
    try:
        conexao = get_connection()
        cursor = conexao.cursor(dictionary=True)

        cursor.execute("SELECT * FROM clientes")
        clientes = cursor.fetchall()

        return jsonify(clientes)

    except Error as e:
        return jsonify({
            "erro": str(e)
        }), 500

    finally:
        cursor.close()
        conexao.close()

@app.route('/pets', methods=['POST'])
def criar_pet():
    try:
        data = request.json

        conexao = get_connection()
        cursor = conexao.cursor()

        sql = """
            INSERT INTO pets (
                nome_pet,
                tipo,
                raca,
                idade,
                cliente_responsavel
            )
            VALUES (%s, %s, %s, %s, %s)
        """

        cursor.execute(sql, (
            data['nome_pet'],
            data.get('tipo'),
            data.get('raca'),
            data.get('idade'),
            data['cliente_responsavel']
        ))

        conexao.commit()

        return jsonify({
            "msg": "Pet cadastrado com sucesso"
        }), 201

    except Error as e:
        return jsonify({
            "erro": str(e)
        }), 500

    finally:
        cursor.close()
        conexao.close()


@app.route('/pets', methods=['GET'])
def listar_pets():
    try:
        conexao = get_connection()
        cursor = conexao.cursor(dictionary=True)

        cursor.execute("""
            SELECT 
                pets.id,
                pets.nome_pet,
                pets.tipo,
                pets.raca,
                pets.idade,
                clientes.nome AS cliente
            FROM pets
            INNER JOIN clientes
            ON pets.cliente_responsavel = clientes.id
        """)

        pets = cursor.fetchall()

        return jsonify(pets)

    except Error as e:
        return jsonify({
            "erro": str(e)
        }), 500

    finally:
        cursor.close()
        conexao.close()

@app.route('/atendimentos', methods=['POST'])
def criar_atendimento():
    try:
        data = request.json

        conexao = get_connection()
        cursor = conexao.cursor()

        sql = """
            INSERT INTO atendimentos (
                pet_id,
                tipo_servico,
                data_atendimento,
                valor
            )
            VALUES (%s, %s, %s, %s)
        """

        cursor.execute(sql, (
            data['pet_id'],
            data.get('tipo_servico'),
            data.get('data_atendimento'),
            data.get('valor')
        ))

        conexao.commit()

        return jsonify({
            "msg": "Atendimento cadastrado com sucesso"
        }), 201

    except Error as e:
        return jsonify({
            "erro": str(e)
        }), 500

    finally:
        cursor.close()
        conexao.close()


@app.route('/atendimentos', methods=['GET'])
def listar_atendimentos():
    try:
        conexao = get_connection()
        cursor = conexao.cursor(dictionary=True)

        cursor.execute("""
            SELECT 
                atendimentos.id,
                pets.nome_pet,
                atendimentos.tipo_servico,
                atendimentos.data_atendimento,
                atendimentos.valor
            FROM atendimentos
            INNER JOIN pets
            ON atendimentos.pet_id = pets.id
        """)

        atendimentos = cursor.fetchall()

        return jsonify(atendimentos)

    except Error as e:
        return jsonify({
            "erro": str(e)
        }), 500

    finally:
        cursor.close()
        conexao.close()

@app.route('/fornecedores', methods=['POST'])
def criar_fornecedor():
    try:
        data = request.json

        conexao = get_connection()
        cursor = conexao.cursor()

        sql = """
            INSERT INTO fornecedores (
                nome,
                telefone,
                produto
            )
            VALUES (%s, %s, %s)
        """

        cursor.execute(sql, (
            data['nome'],
            data.get('telefone'),
            data.get('produto')
        ))

        conexao.commit()

        return jsonify({
            "msg": "Fornecedor cadastrado com sucesso"
        }), 201

    except Error as e:
        return jsonify({
            "erro": str(e)
        }), 500

    finally:
        cursor.close()
        conexao.close()


@app.route('/fornecedores', methods=['GET'])
def listar_fornecedores():
    try:
        conexao = get_connection()
        cursor = conexao.cursor(dictionary=True)

        cursor.execute("SELECT * FROM fornecedores")

        fornecedores = cursor.fetchall()

        return jsonify(fornecedores)

    except Error as e:
        return jsonify({
            "erro": str(e)
        }), 500

    finally:
        cursor.close()
        conexao.close()

@app.route('/vendas', methods=['POST'])
def criar_venda():
    try:
        data = request.json

        conexao = get_connection()
        cursor = conexao.cursor()

        sql = """
            INSERT INTO vendas (
                cliente_id,
                valor_total,
                data_venda
            )
            VALUES (%s, %s, %s)
        """

        cursor.execute(sql, (
            data['cliente_id'],
            data.get('valor_total'),
            data.get('data_venda')
        ))

        conexao.commit()

        return jsonify({
            "msg": "Venda cadastrada com sucesso"
        }), 201

    except Error as e:
        return jsonify({
            "erro": str(e)
        }), 500

    finally:
        cursor.close()
        conexao.close()


@app.route('/vendas', methods=['GET'])
def listar_vendas():
    try:
        conexao = get_connection()
        cursor = conexao.cursor(dictionary=True)

        cursor.execute("""
            SELECT 
                vendas.id,
                clientes.nome,
                vendas.valor_total,
                vendas.data_venda
            FROM vendas
            INNER JOIN clientes
            ON vendas.cliente_id = clientes.id
        """)

        vendas = cursor.fetchall()

        return jsonify(vendas)

    except Error as e:
        return jsonify({
            "erro": str(e)
        }), 500

    finally:
        cursor.close()
        conexao.close()

@app.route('/teste')
def teste():
    return jsonify({
        "status": "ok"
    })

if __name__ == '__main__':
    app.run(
        host='0.0.0.0',
        port=5000,
        debug=False
    )