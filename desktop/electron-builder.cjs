// Packaging settings for the Windows app.
// The Microsoft Store package (AppX/MSIX) needs your Partner Center details. Set these when you build:
//   WINDOWS_IDENTITY   = Package/Identity/Name      (e.g. 12345HFactor543Studios.UnProcrastInator)
//   WINDOWS_PUBLISHER  = Package/Identity/Publisher (e.g. CN=XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX)
//   WINDOWS_PUBLISHER_NAME = Publisher display name (e.g. HFactor543 Studios)
// Without them the package builds with placeholder values: fine for testing, but the Store will reject it.
module.exports = {
  appId: 'com.hfactor543.unprocrastinator',
  productName: 'Un-procrast-inator',
  copyright: 'Copyright © 2026 HFactor543 Studios',
  directories: { output: 'dist-win', buildResources: 'build' },
  files: ['main.cjs', 'preload.cjs', 'app/**/*', 'package.json'],
  asar: true,
  win: { icon: 'build/icon.png', target: ['nsis', 'portable'] },
  nsis: {
    oneClick: false,
    perMachine: false,
    allowToChangeInstallationDirectory: true,
    createDesktopShortcut: true,
    createStartMenuShortcut: true,
    artifactName: 'Un-procrast-inator-Setup-${version}.${ext}',
  },
  portable: { artifactName: 'Un-procrast-inator-${version}-portable.${ext}' },
  appx: {
    applicationId: 'UnProcrastInator',
    displayName: 'Un-procrast-inator',
    identityName: process.env.WINDOWS_IDENTITY || 'HFactor543Studios.UnProcrastInator',
    publisher: process.env.WINDOWS_PUBLISHER || 'CN=00000000-0000-0000-0000-000000000000',
    publisherDisplayName: process.env.WINDOWS_PUBLISHER_NAME || 'HFactor543 Studios',
    backgroundColor: '#F70F85',
    languages: ['en-US', 'en-ZA'],
    artifactName: 'Un-procrast-inator-Store-${version}.${ext}',
  },
}
