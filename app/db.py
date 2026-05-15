import mysql.connector
import os
import time

def get_connection():
    retries = 5
    for i in range(retries):
        try:
            conexao = mysql.connector.connect(
                host=os.environ.get("DB_HOST", "mysql-service"),
                user=os.environ.get("DB_USER", "aluno"),
                password=os.environ.get("DB_PASSWORD", "senha123"),
                database=os.environ.get("DB_NAME", "petlove"),
                connection_timeout=10
            )
            return conexao
        except mysql.connector.Error as e:
            print(f"[db] Tentativa {i+1}/{retries} falhou: {e}")
            if i < retries - 1:
                time.sleep(3)
    raise Exception("Não foi possível conectar ao banco de dados após várias tentativas.")
