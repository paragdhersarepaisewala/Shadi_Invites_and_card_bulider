# Adding New Invitation Templates

The web studio auto-discovers every folder inside `raea-studio/projects/shadi-invites/templates/<template-id>/` that contains:

1. `template.json` — metadata read by the web app:
   ```json
   {
     "id": "my-new-template",
     "name": "My New Template",
     "tagline": "Short one-line description",
     "description": "Longer description shown in the template picker",
     "entry": "templates/my-new-template/edit.tsx",
     "compositionId": "my-new-template",
     "width": 1080,
     "height": 1920,
     "fps": 30,
     "durationSeconds": 36,
     "recommendedMusic": "music/royal-shehnai.m4a",
     "palette": ["#5b0d15", "#d4a843", "#fbf5e9", "#121a36"],
     "tags": ["Royal", "Floral"],
     "supportsFunctions": true,
     "maxFunctionsDisplay": 5,
     "previewCover": "indian/bg-palace-courtyard.png"
   }
   ```

2. `edit.tsx` — a `raea` React composition exporting `default` (accepting `Partial<InvitationProps>`) and calling `registerRoot(...)` with `<Composition id="..." ... />`.
   Reuse shared components from `../../components/IndianMotifs` and types from `../../components/Types`.
   Restarting is not even required — `/api/templates` scans this directory live!
