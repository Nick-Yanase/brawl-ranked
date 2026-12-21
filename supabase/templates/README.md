# Emails do Supabase

Os arquivos desta pasta não são enviados sozinhos: o conteúdo é colado no painel do Supabase.

## Antes de tudo: SMTP próprio

O serviço de email padrão do Supabase só entrega para membros do time do projeto e envia 2 emails por hora. Em projetos gratuitos criados a partir de 3 de junho de 2026, os modelos só podem ser editados com SMTP próprio.

Em **Authentication → Emails → SMTP Settings**:

| Campo | Valor |
|---|---|
| Sender name | `Brawl Ranked` |
| Sender email | endereço verificado no provedor de email |
| Host, porta, usuário e senha | dados do provedor |

Deixe desligado o rastreamento de cliques do provedor: ele reescreve os links e eles param de funcionar.

## Modelos

Em **Authentication → Emails → Templates**:

| Modelo no painel | Assunto | Arquivo |
|---|---|---|
| Confirm sign up | `Confirme seu email no Brawl Ranked` | `confirm-signup.html` |
| Reset password | `Crie uma nova senha no Brawl Ranked` | `reset-password.html` |
| Password changed (notificação, precisa ser ligada) | `Sua senha do Brawl Ranked foi alterada` | `password-changed.html` |

## Endereços

Os links levam para `/auth/confirm` no endereço de onde o usuário fez o pedido. Em **Authentication → URL Configuration → Redirect URLs**, cadastre `<endereço do app>/auth/confirm` para cada ambiente, como `http://localhost:5173/auth/confirm`. Um endereço fora da lista é trocado pelo Site URL, e o link não funciona.
