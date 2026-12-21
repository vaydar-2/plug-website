export const release = {
  version: "v1.0.0-preview.1",
  tag: "v1.0.0-preview.1",
  channel: "Windows Preview",
  isPreview: true,
  repositoryUrl: "https://github.com/vaydar-2/plug",
  releasesUrl: "https://github.com/vaydar-2/plug/releases",
  readmeUrl: "https://github.com/vaydar-2/plug#readme",
  issuesUrl: "https://github.com/vaydar-2/plug/issues",
  downloads: [
    {
      id: "msi",
      name: "Windows Installer",
      format: ".msi",
      filename: "Plug-1.0.msi",
      size: "58.1 MB",
      url: "https://github.com/vaydar-2/plug/releases/download/v1.0.0-preview.1/Plug-1.0.msi",
      description:
        "Standard Windows installation. Installs Plug under Program Files and adds the plug command to your PATH.",
      details: [
        "Installs to C:\\Program Files\\Plug",
        "Adds Plug to the machine PATH for use from any terminal",
        "Includes a private Java runtime",
      ],
    },
    {
      id: "zip",
      name: "Windows Portable",
      format: ".zip",
      filename: "Plug-Windows-x64.zip",
      size: "57.3 MB",
      url: "https://github.com/vaydar-2/plug/releases/download/v1.0.0-preview.1/Plug-Windows-x64.zip",
      description:
        "Portable application bundle. Extract it anywhere and run plug.exe directly without installing.",
      details: [
        "Self-contained application image: plug.exe, app/, and runtime/",
        "No installation or PATH changes required",
        "Includes a private Java runtime",
      ],
    },
  ],
  platformsNote:
    "Preview builds are currently available for Windows x64 only. The packaged application includes a private Java runtime, so no separate Java installation is required.",
} as const;

export type ReleaseDownload = (typeof release.downloads)[number];
