# Liuba UI Skill

A reference-led workflow for designing, building, and verifying webpages with Codex. Use it for new pages, redesigns, focused component changes, and implementation from an approved mockup.

[简体中文](README.zh-CN.md)

## Workflow

1. **Define the first action.** Start at the real product entry point. Identify what the user sees, what they do first, and what feedback they receive.
2. **Lock the visual reference.** Use the approved mockup directly, or generate section-by-section references with `imagegen-frontend-web` and ImageGen. Supply existing artwork and brand samples as actual inputs.
3. **Build the webpage.** Use Frontend App Builder with the project's stack. Put text and controls in real frontend components, and preserve navigation, state, focus, and return behavior.
4. **Verify in a browser.** Reload from the real entry point, compare screenshots using the same viewport and state, and exercise the primary interaction and applicable return or recovery paths.
5. **Hand off the evidence.** Share the preview, reference, screenshots, and the interactions verified. A design-only request ends at the reference stage.

The [skill instructions](SKILL.md) describe the workflow and what to do when a tool is unavailable.

## Website examples

Each example includes an ImageGen reference, a working webpage, and desktop and mobile browser screenshots. [Download the repository](https://github.com/leoliao19911017-stack/liuba-ui-skill/archive/refs/heads/main.zip), unzip it, and open the example’s `index.html` in your browser.

| [Driftform](examples/driftform/) | [Daymark](examples/daymark/) | [Meterline](examples/meterline/) |
| --- | --- | --- |
| ![Driftform ceramic shop](examples/driftform/desktop.png) | ![Daymark city events](examples/daymark/desktop.png) | ![Meterline energy monitoring](examples/meterline/desktop.png) |
| Pick a glaze and quantity, then add to the bag. | Filter by category, save an event, and open your saved list. | Change the reporting window and acknowledge an alert. |

[See the screenshots](README.zh-CN.md#网页示例).

## Install for Codex

PowerShell

```powershell
$liubaCodexRoot = if ($env:CODEX_HOME) { $env:CODEX_HOME } else { Join-Path $HOME '.codex' }
$liubaSkillsRoot = Join-Path $liubaCodexRoot 'skills'
New-Item -ItemType Directory -Force -Path $liubaSkillsRoot | Out-Null
git clone --single-branch --depth 1 https://github.com/leoliao19911017-stack/liuba-ui-skill.git (Join-Path $liubaSkillsRoot 'liuba-ui-skill')
```

POSIX shell

```sh
liuba_skills_root="${CODEX_HOME:-$HOME/.codex}/skills"
mkdir -p "$liuba_skills_root"
git clone --single-branch --depth 1 https://github.com/leoliao19911017-stack/liuba-ui-skill.git "$liuba_skills_root/liuba-ui-skill"
```

Start a new Codex session and invoke `$liuba-ui-skill`.

```text
Use $liuba-ui-skill to redesign this events listing using the attached brand references. Verify that a visitor can filter events, save one, and return to the list.
```

Use the installed `imagegen-frontend-web` and `build-web-apps:frontend-app-builder` skills for their respective stages when available. The workflow includes fallbacks for missing tools.

[MIT License](LICENSE)
