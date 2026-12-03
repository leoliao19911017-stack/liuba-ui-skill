# Liuba UI Skill

A repeatable Codex workflow drawn from how 六爸趣学 designs and builds its website. It covers new pages, redesigns, focused component changes, and implementation from user-approved references.

[简体中文](README.zh-CN.md)

## Workflow

1. **Define the first action.** Start at the real product entry point. Identify what the user sees, what they do first, and what feedback they receive.
2. **Lock the visual reference.** Use the approved mockup directly, or generate section-by-section references with `imagegen-frontend-web` and ImageGen. Supply existing artwork and brand samples as actual inputs.
3. **Build the webpage.** Use Frontend App Builder with the project's stack. Put text and controls in real frontend components, and preserve navigation, state, focus, and return behavior.
4. **Verify in a browser.** Reload from the real entry point, compare screenshots using the same viewport and state, and exercise the primary interaction and applicable return or recovery paths.
5. **Hand off the evidence.** Share the preview, reference, screenshots, and the interactions verified. A design-only request ends at the reference stage.

The [skill instructions](SKILL.md) describe the workflow and fallback paths. The [learning-page example](references/learning-pages.md) shows how the workflow applies to a course library and interactive lessons.

## Install for Codex

PowerShell

```powershell
$liubaCodexRoot = if ($env:CODEX_HOME) { $env:CODEX_HOME } else { Join-Path $HOME '.codex' }
$liubaSkillsRoot = Join-Path $liubaCodexRoot 'skills'
New-Item -ItemType Directory -Force -Path $liubaSkillsRoot | Out-Null
git clone --single-branch https://github.com/leoliao19911017-stack/ultra-ui-skill.git (Join-Path $liubaSkillsRoot 'liuba-ui-skill')
```

POSIX shell

```sh
liuba_skills_root="${CODEX_HOME:-$HOME/.codex}/skills"
mkdir -p "$liuba_skills_root"
git clone --single-branch https://github.com/leoliao19911017-stack/ultra-ui-skill.git "$liuba_skills_root/liuba-ui-skill"
```

Start a new Codex session and invoke `$liuba-ui-skill`.

```text
Use $liuba-ui-skill to redesign this course library using the supplied artwork. Verify opening a course and returning to its original position.
```

Use the installed `imagegen-frontend-web` and `build-web-apps:frontend-app-builder` skills for their respective stages when available. The workflow includes fallbacks for missing tools.

## Previous version

Liuba UI Skill replaces Ultra UI Skill in the existing repository. If you installed the old skill under `ultra-ui-skill`, move that folder outside your active skill directories after installing `liuba-ui-skill`.

The [style presets](references/style-presets.md) are available when a project needs a visual direction. The previous [Mosaic showcase and preset gallery](https://github.com/leoliao19911017-stack/ultra-ui-skill/tree/4edcadb63db05a078fb0b4cb19e670ccfa72b81b) remains available at its original commit.

[MIT License](LICENSE)
