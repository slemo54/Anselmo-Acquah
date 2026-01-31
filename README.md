# Plasmo AI

Web app italiana per la generazione di video cinematografici con intelligenza artificiale. Basata su Google Veo 3.1 e costruita con Next.js, Supabase e Tailwind CSS.

## 🚀 Caratteristiche

- **Generazione Video AI**: Crea video da testo, fotogrammi chiave o immagini di riferimento
- **Qualità Professionale**: Supporto per 720p, 1080p e 4K
- **Sistema Crediti**: Gestione crediti per le generazioni
- **Autenticazione Completa**: Login/Registrazione con Supabase Auth
- **Storico Video**: Salva e consulta tutti i video generati
- **UI Moderna**: Design dark mode responsive e intuitivo
- **Completamente in Italiano**

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) con App Router
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Database**: [Supabase](https://supabase.com/) (PostgreSQL + Auth + Storage)
- **AI**: [Google GenAI](https://ai.google.dev/) (Veo 3.1)
- **Icons**: [Lucide React](https://lucide.dev/)
- **TypeScript**: Per type safety

## 📁 Struttura Progetto

```
plasmo-ai/
├── app/                    # Next.js App Router
│   ├── api/               # API Routes
│   │   └── generate-video/# Endpoint generazione video
│   ├── auth/callback/     # Callback OAuth
│   ├── dashboard/         # Dashboard principale (studio)
│   ├── storico/          # Storico video
│   ├── login/            # Pagina login/registrazione
│   ├── globals.css       # Stili globali
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Landing page
├── components/
│   ├── studio/           # Componenti studio video
│   │   ├── prompt-form.tsx
│   │   └── video-result.tsx
│   ├── ui/               # Componenti UI riutilizzabili
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── icons.tsx
│   │   └── input.tsx
│   └── navbar.tsx        # Navbar con auth
├── lib/
│   └── supabase.ts       # Client Supabase
├── types/
│   ├── index.ts          # Tipi TypeScript
│   └── database.ts       # Tipi Supabase
├── .env.local.example    # Template variabili ambiente
├── next.config.ts
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## 🚀 Deploy

Vedi `DEPLOY-GUIDE.md` per istruzioni dettagliate.

### Variabili Env richieste:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
GOOGLE_AI_API_KEY=
```

## 💰 Costi Crediti

| Risoluzione | Costo |
|-------------|-------|
| 720p | 10 crediti |
| 1080p | 15 crediti |
| 4K | 20 crediti |

8 crediti gratis per nuovi utenti.

## 📄 Licenza

MIT License

---

Fatto con ❤️ in Italia 🇮🇹
