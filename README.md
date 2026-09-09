# ☕ typescript_tools

A reusable TypeScript library that can be integrated into your project 

The project uses **pnpm** for dependency management and development.

---

# Installation
This section describes the available methods for obtaining and integrating **`typescript_tools`** into your project.

## Source
- **GitHub**
- **npm**

## Acquisition Methods

| Category | Examples |
| :--- | :--- |
| 📦 **Package Manager** | npm · pnpm · yarn |
| 📥 **Git Clone** | `git clone` |
| ⚙️ **Configuration** | `package.json` |
| 📄 **Source Code** | Direct Download · Copy |

## Acquisition Combinations

| 📦 **Package Manager** | ⚙️ **Configuration** | **Source**| Guide |
| :---: | :---: | :---: | :--- |
| pnpm | `package.json` | npm | [pnpm npm Dependency Installation](#pnpm-npm-dependency-installation) |
| pnpm | `package.json` | GitHub | [pnpm GitHub Dependency Installation](#pnpm-github-dependency-installation) |

### pnpm npm Dependency Installation

Add `@alims-engineering/typescript_tools` to your project's `package.json`:

```json
{
  "dependencies": {
    "@alims-engineering/typescript_tools": "latest"
  }
}
```

Then install the dependencies:

```bash
pnpm install
```

After installation, `@alims-engineering/typescript_tools` can be imported and used in your project.

### pnpm GitHub Dependency Installation
Add `typescript_tools` to your project's `package.json`:

```json
{
  "dependencies": {
    "@alims-engineering/typescript_tools": "git+https://github.com/alims-engineering/typescript_tools.git"
  }
}
```

Add the following configuration to your project's `pnpm-workspace.yaml` file:

```yaml 
allowBuilds: 
  "@alims-engineering/typescript_tools@git+https://github.com/alims-engineering/typescript_tools.git": true 
```

Then install the dependencies:

``` bash
pnpm install
```
After installation, `typescript_tools` can be imported and used in your project

---
### 📥 Git Clone

You can also clone `java_tools` directly into your local development environment.

#### 🐧 Linux

Clone the repository:

```bash
git clone https://github.com/alims-engineering/typescript_tools.git "/Alims/engineering/typescript_tools"
```

Then include the project in your build configuration.

---

#### 🪟 Windows

Clone the repository:

```bash
git clone https://github.com/alims-engineering/typescript_tools.git "C:/Alims/engineering/typescript_tools"
```

Then include the project in your build configuration.

