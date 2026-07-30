# Artefactos del ciclo del software usados como referencia

Para la codificación del componente frontend se tuvieron en cuenta los artefactos trabajados previamente en el proyecto formativo:

1. **Historias de usuario:** gestión de clientes mediante registro, consulta, actualización y eliminación.
2. **Casos de uso:** usuario registra cliente, consulta cliente, edita cliente y elimina cliente.
3. **Prototipo de interfaz:** formulario y tabla de clientes como estructura principal.
4. **Modelo de datos:** campos básicos del cliente: nombre, correo, teléfono y dirección.
5. **Proyecto backend previo:** módulo de gestión de clientes trabajado con Java, Spring Boot y MySQL.
6. **Lista de chequeo frontend:** verificación de componentes, eventos, validaciones, estructura y versionamiento.

## Componentes seleccionados y justificación

| Componente | Justificación |
|---|---|
| Header | Identifica la evidencia y el módulo del proyecto. |
| DashboardStats | Presenta información rápida del estado del módulo. |
| SearchBar | Permite filtrar registros y mejora la experiencia de usuario. |
| ClienteForm | Centraliza el registro y edición de clientes. |
| ClienteList | Muestra la información del cliente en formato organizado. |
| ChecklistFrontend | Evidencia el cumplimiento de los criterios del frontend. |
| useClientes | Separa la lógica de negocio de la interfaz visual. |

## Estándares aplicados

- Componentes en PascalCase.
- Funciones y variables en camelCase.
- Archivos organizados por responsabilidad.
- Comentarios en secciones importantes del código.
- Validaciones separadas en archivo utilitario.
- Uso de carpetas `components`, `hooks`, `utils`, `data` y `styles`.
