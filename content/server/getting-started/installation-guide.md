---
title: "Installation Guide"
sidebar_position: 2
status: needs-review
source: "https://web.archive.org/web/20071205084241/http://www.inmaniylem.com/index.php?title=Installation_Guide"
---

_If you have UO & Razor installed already and just want to connect to In Mani Ylem, skip to step 8._

1.  **Download the AOS era install file (or CD)**  
    [http://www.filecloud.com/files/file.php?file\_id=1578](https://web.archive.org/web/20071205080030/http://www.filecloud.com/files/file.php?file_id=1578 "http://www.filecloud.com/files/file.php?file_id=1578") (Thanks, Spades)  
    This is a link to a working download (at the time of this writing). If it doesn't work, just Google that filename and I'm sure something will come up.
    -   Note about Mondains Legacy (UOML\_Setup.exe) This install will work for playing on In Mani Ylem, but it is _NOT_ recommended. The reason being, it has certain map changes that will result in you seeing areas/buildings that are not there. Players with AOS install will be able to run through the areas, you will be completely stuck. Use this install at your own peril.
2.  **Install it**  
    Always install the 2D version.
3.  **Patch it up immediately after install**  
    This has its pros and cons. At the time of this writing, the most recent version works terrible for me. (5.0.7.1) I have to patch, and then overwrite the client.exe with an older one. This may or may not be the case for you. The server requires at least a client version of 4.0.11 or newer if you plan on doing that.
    -   Either way it is a good idea to fully patch because it updates the existing client art and map files. To patch, run the "Ultima Online 2D" icon on your desktop. (Just once!)
    -   It also installs an html link to "account registrations" this only applies if you plan to register a real UO account. Delete it from your desktop.
4.  **Delete some of the obnoxious files**
    -   In the UO/music/ directory there are 3 .bik video files. I always sort by size to find them all, then delete the 3 largest ones. There are various uo.cfg options that supposedly disable these intro screens, but sometimes they revert back. Deleting these files prevents it forever.
    -   I also take this time to copy the 512lk midi files in the /512 directory and overwrite the files in the main music directory. This way it plays the real old music I remembered from beta and beyond, when I do get in the mood and turn my music on.
5.  **Now we overwrite some of the files in the main /UO install directory.**  
    None of this is required - it is just personal preference. It should be noted that you must make backup copies of any files you replace if you ever plan on patching again. The patch program checks the file sizes before doing anything, and if these have been replaced it doesn't work. Unless you are positive you wont need to patch again, make backups.
    -   **[Bodyconv.def](https://web.archive.org/web/20071205080030/http://www.inmaniylem.com/images/Bodyconv.def "http://www.inmaniylem.com/images/Bodyconv.def")** - This file contains the translation for the monster BodyIDs from 2D to 3D. I at one point decoded this file and set it up to suit my tastes. For example, I liked the newer 3D "red" krakens, but I wanted the old Daemon models. If you played UO in the old days, you will be glad you did this.
    -   **[tiledata.mul](https://web.archive.org/web/20071205080030/http://www.inmaniylem.com/images/tiledata.mul "http://www.inmaniylem.com/images/tiledata.mul")** - Only replace this file if you are playing on In Mani Ylem and want to have the same tiledata file as the server. This is important because if your files mismatch, some of the land statics get in the way. For example, brambles and saplings will cause client rubberbanding effects. If you are playing on OSI servers (or other player shards), patch this file to the latest version and leave it alone.
    -   **[client.exe](https://web.archive.org/web/20071205080030/http://youturd.com/uo/client.4.0.11.f.exe "http://youturd.com/uo/client.4.0.11.f.exe")** - _(We have located a working download link for client version 4.0.11f. Note: Be sure to rename this file to client.exe once you copy it to the UO directory)_  
        After patching, you may want to use an older client. This has its pros and cons. You may get better performance, and you get less ML and AOS era options to mess with. Using an older client.exe does, however, break some of the data on the status bar if you choose to use the old "Pre-AOS Status Bar" option.
6.  **Download & install Razor**  
    [http://razor.runuo.com/download.php](https://web.archive.org/web/20071205080030/http://razor.runuo.com/download.php "http://razor.runuo.com/download.php")  
    Razor is a UOA style external program that makes life in UO much easier. It is also a requirement if you plan on connecting directly to the shard without UOConnect or UOGateway.
7.  **Make a nice UO desktop icon!**  
    Maybe I am a stickler for details, but I always do this. I delete the 'Ultima Online 2D" icon from my desktop, then rename the 'Razor' icon on my desktop to 'Ultima Online'. Then go into the icon properties, choose a new icon, and point it towards UO\\uo.exe. (this file is actually the patch launcher) Then you get to choose the nice UO icon like it had in 1997.
8.  **Configure Razor**  
    When you see the welcome screen, enter the name of the server you need to connect to. For connecting to IMY, enter : **uo.inmaniylem.com**. Port is **2593** (the default).
9.  **Connect to In Mani Ylem**  
    When you first connect, whatever you enter for an account name and password gets created as an account (unless it already exists, then you get a bad password error).

Enjoy!
