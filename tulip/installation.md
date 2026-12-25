---
title: "Installation"
description: "Installing Supervertaler Tulip on Windows and making it the program that opens .tmx and .sdltm files."
---

Tulip comes with an installer. It needs no administrator rights and there is nothing to install first: Tulip runs on the .NET Framework that is part of Windows 10 and Windows 11.

:::note
The installer cannot be downloaded yet. This page describes how installing will work once Tulip is released.
:::

### 1. Run the installer

Windows may stop it with *Windows protected your PC*. That is because the installer is not signed yet, not because anything is wrong with it: click **More info**, then **Run anyway**.

Tulip is installed for you only, not for other users of the computer, in `C:\Users\<you>\AppData\Local\Programs\Supervertaler Tulip`. The installer adds a Start menu entry and tells Windows that Tulip can open `.tmx` and `.sdltm` files.

### 2. Open translation memories with a double-click

The installer cannot make Tulip the program that a double-click starts: Windows keeps that choice for you. So the first time:

1. Double-click a `.tmx` file (or a Trados `.sdltm` file).
2. Windows asks which program to use. Select **Tulip**, then **Always**.

From then on a double-click opens the file in Tulip.

If another program opens without Windows asking, right-click the file and choose **Open with > Choose another app**. Tulip is under *Suggested apps*. If it is not in the list, scroll to the end of it, click **Choose an app on your PC** and select `Tulip.exe` in the folder above.

The two file types are set separately, so do this once for `.tmx` and once for `.sdltm` if you want both.

### Trados packages

For Trados packages (`.sdlppx`, `.sdlrpx`) the installer adds **View in Tulip** and **Unpack with Tulip** to the right-click menu, and Tulip to **Open with**. A double-click on a package stays with Trados Studio. See [Looking inside a Trados package](/tulip/packages/).

### Bilingual files

For Trados bilingual files (`.sdlxliff`), Phrase files (`.mxliff`) and memoQ files (`.mqxlz`, `.mqxliff`) the installer adds **View in Tulip** to the right-click menu, and Tulip to **Open with**. In Windows 11 the right-click entry is under **Show more options**. A double-click stays with the program that opens them now, such as Trados Studio.

### Installing a newer version

Tulip does not update itself. To get a newer version, close Tulip and run the new installer: it goes over the old version, and your choice for double-clicking stays as it is.

### Removing Tulip

Use **Settings > Apps > Installed apps** in Windows, find *Supervertaler Tulip* and choose **Uninstall**. This removes everything the installer added. Your translation memories are not touched.
