# Paso a paso para entregar la evidencia

## 1. Abrir la carpeta del proyecto

Extraer el archivo ZIP y entrar a la carpeta:

```powershell
cd "C:\Users\braya\Downloads\Brayan_Cortes_AA4_EV03"
```

## 2. Instalar dependencias

```powershell
npm install
```

## 3. Ejecutar el proyecto

```powershell
npm run dev
```

Abrir en el navegador la URL mostrada por Vite, normalmente:

```text
http://localhost:5173
```

## 4. Probar la aplicación

Realizar estas pruebas:

1. Verificar página inicial.
2. Registrar un cliente.
3. Buscar cliente.
4. Editar cliente.
5. Eliminar cliente.
6. Probar validaciones dejando campos vacíos o escribiendo correo inválido.

## 5. Subir a GitHub

Crear repositorio en GitHub llamado:

```text
Brayan_Cortes_AA4_EV03
```

Luego ejecutar:

```powershell
git init
git add .
git commit -m "Evidencia AA4 EV03 componente frontend React"
git branch -M main
git remote add origin https://github.com/Badromance115/Brayan_Cortes_AA4_EV03.git
git push -u origin main
```

Si el remoto ya existe:

```powershell
git remote set-url origin https://github.com/Badromance115/Brayan_Cortes_AA4_EV03.git
git push -u origin main
```

## 6. Comprimir carpeta final

Comprimir la carpeta con el nombre:

```text
Brayan_Cortes_AA4_EV03.zip
```

Subir ese archivo ZIP a la plataforma SENA.
