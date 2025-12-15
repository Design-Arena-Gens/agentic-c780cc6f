# 🚤 Boat Photo Transformer

AI-powered web application that transforms boat photos from trailers into stunning professional shots of boats in water.

## Features

- **AI Image Analysis**: Uses GPT-4 Vision to analyze boat type, features, and characteristics
- **Professional Transformation**: Generates magazine-quality photos using DALL-E 3
- **Bulk Processing**: Upload and transform multiple images at once
- **Smart Enhancement**:
  - Removes trailers, wheels, straps, and parking backgrounds
  - Places boats in beautiful waterways, marinas, or coastal scenes
  - Zoom lens perspective (70-200mm) for impressive boat presence
  - Wide-angle interior shots for spacious appearance
  - Professional lighting and color grading

## Setup

### Prerequisites

- Node.js 18+
- OpenAI API key

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file:
   ```bash
   OPENAI_API_KEY=your_openai_api_key_here
   ```

4. Run development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000)

## Deployment to Vercel

```bash
# Build locally
npm run build

# Deploy to production
vercel --prod

# Add environment variable in Vercel dashboard:
# OPENAI_API_KEY = your_key_here
```

## Technology Stack

- Next.js 14 (App Router)
- OpenAI GPT-4 Vision + DALL-E 3
- Tailwind CSS
- TypeScript

## Usage

1. Upload boat photos from trailers/parking lots
2. AI analyzes and generates professional water shots
3. Download transformed images

## Project URL

https://claude-project-c780cc6f-9804-49f5-a76e-5c7a1e1be89a.vercel.app
