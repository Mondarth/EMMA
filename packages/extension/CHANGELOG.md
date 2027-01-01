## [0.18.1](https://github.com/Mondarth/EMMA/compare/extension-v0.18.0...extension-v0.18.1) (2027-01-01)

### Build System

* **deps-dev:** Bump @types/chrome from 0.3.9 to 0.3.10 ([8e7e00a](https://github.com/Mondarth/EMMA/commit/8e7e00a4f7d445ddcc3c4f62e827470bc954dbf1))
* **deps-dev:** move to web-ext 10.10.0, minimatch 11 for multimatch ([a606daa](https://github.com/Mondarth/EMMA/commit/a606daa9382205fb37f283f939a1c3077796cf1d)), references [#303](https://github.com/Mondarth/EMMA/issues/303)
* **deps:** move to @mondarth/fvtt-resolver 0.11.8 and contract 0.9.1 ([093cf0b](https://github.com/Mondarth/EMMA/commit/093cf0b4f54fe49777b233935e48b4d8864e67e2)), closes [#277](https://github.com/Mondarth/EMMA/issues/277), references [#277](https://github.com/Mondarth/EMMA/issues/277)
* **deps:** move to Node.js 26 ([0a67b23](https://github.com/Mondarth/EMMA/commit/0a67b235489bf8a3898e1d72a4242d3cb3cba87e))

## [0.18.0](https://github.com/Mondarth/EMMA/compare/extension-v0.17.0...extension-v0.18.0) (2026-12-05)

### Features

* **extension:** run on Foundry VTT 13's setup screen ([1c734a0](https://github.com/Mondarth/EMMA/commit/1c734a097bf90aabb015c71728ca5d89d0650cd7))
* **module:** run on Foundry VTT 13 as well as 14 ([e4c1715](https://github.com/Mondarth/EMMA/commit/e4c1715403ffc9e3da45e6063e3ce03a4fde0c43))

### Bug Fixes

* **module:** keep icons out of the names of buttons on Foundry VTT 13 ([4ee63e2](https://github.com/Mondarth/EMMA/commit/4ee63e2d06df758d0057ab2d435685fe8f259214))

## [0.17.0](https://github.com/Mondarth/EMMA/compare/extension-v0.16.2...extension-v0.17.0) (2026-12-02)

### Features

* **extension:** submit each release to the Chrome Web Store ([e1aac6a](https://github.com/Mondarth/EMMA/commit/e1aac6af4281e15739e689a27e8d58928e131eab))

## [0.16.2](https://github.com/Mondarth/EMMA/compare/extension-v0.16.1...extension-v0.16.2) (2026-11-29)

### Bug Fixes

* **setup:** keep noncharacters out of the script Chromium injects ([e99e6cd](https://github.com/Mondarth/EMMA/commit/e99e6cd963829bf580684c6686ee3a2e3649828c))

## [0.16.1](https://github.com/Mondarth/EMMA/compare/extension-v0.16.0...extension-v0.16.1) (2026-11-27)

### Bug Fixes

* **extension:** give AMO the homepage as its add-on edit takes it ([bb621a4](https://github.com/Mondarth/EMMA/commit/bb621a49ea1b822a1303b756958ce2665b1c1ec6))

## [0.16.0](https://github.com/Mondarth/EMMA/compare/extension-v0.15.0...extension-v0.16.0) (2026-11-27)

### Features

* **extension:** leave alpha testing ([18d4639](https://github.com/Mondarth/EMMA/commit/18d4639e1b0b35222ba8c38884161444543851ac))
* **extension:** name the user by their nickname where they set one ([7ed8251](https://github.com/Mondarth/EMMA/commit/7ed82513a4452a986a567815398e1ced47cea630))
* **extension:** submit each release to addons.mozilla.org, listed ([5f536e0](https://github.com/Mondarth/EMMA/commit/5f536e04848abc5ad715bc03d8b82bc8a7a4530d))
* **setup:** build the setup kit into the extension ([78e4148](https://github.com/Mondarth/EMMA/commit/78e4148997edccab96923b191d52d292b81c5728))
* **setup:** leave alpha testing ([f70dad0](https://github.com/Mondarth/EMMA/commit/f70dad082341c2895984c5c533793cc94148e96e))

### Bug Fixes

* **extension:** declare the data the Firefox build sends ([dcad194](https://github.com/Mondarth/EMMA/commit/dcad1945ecc05758bf08e1f232511cc570860986))

## [0.15.0](https://github.com/Mondarth/EMMA/compare/extension-v0.14.0...extension-v0.15.0) (2026-11-27)

### Features

* **setup:** check what the user owns from the footer ([1ad0f21](https://github.com/Mondarth/EMMA/commit/1ad0f2157c98cda72c52796040dbb00cc4603339))
* **setup:** keep out a manifest's package needing unowned premium ([058f4d1](https://github.com/Mondarth/EMMA/commit/058f4d15556c0b9d2e311a9a7406f6b9bfcb3f11))
* **setup:** keep out modules that need unowned premium content ([4ab35f4](https://github.com/Mondarth/EMMA/commit/4ab35f43d8804b3aedab0997d99dc2b75da6e70c))
* **setup:** let the user have EMMA check what they own again ([ba68a26](https://github.com/Mondarth/EMMA/commit/ba68a26c8c41cfb9fa7b5c9c549444ec2eac9ad3))
* **setup:** refuse updates that need unowned premium content ([16ee740](https://github.com/Mondarth/EMMA/commit/16ee740b7480e9256a79bb566c4190915bca5cef))
* **setup:** say why an unused module's update is not planned ([fd2a49b](https://github.com/Mondarth/EMMA/commit/fd2a49bcdc0511733ce9e825fb9f3e5448ab3038))
* **setup:** show a planned install's listing in its panel ([b8adfcc](https://github.com/Mondarth/EMMA/commit/b8adfcc6c21a7d49e5c75df0a7a324acc6b4ca07))

## [0.14.0](https://github.com/Mondarth/EMMA/compare/extension-v0.13.1...extension-v0.14.0) (2026-11-24)

### Features

* **extension:** sign in at Mondarth's accounts ([d170d9f](https://github.com/Mondarth/EMMA/commit/d170d9f33431f8a900a1141d37e0dae1dd1003c3))

### Bug Fixes

* **setup:** back up worlds that use what was added against advice ([217251a](https://github.com/Mondarth/EMMA/commit/217251ab2f78261045a4859c12dc5afa7f6c2156))
* **setup:** list what was added against advice before a run ([32f5b80](https://github.com/Mondarth/EMMA/commit/32f5b8018c5b891f49e7f919279d68dd0e660544))

## [0.13.1](https://github.com/Mondarth/EMMA/compare/extension-v0.13.0...extension-v0.13.1) (2026-11-21)

### Bug Fixes

* **setup:** offer an own manifest's version only from its URL ([02e6caf](https://github.com/Mondarth/EMMA/commit/02e6caf42384a744f40906b35d7408596f67f0af))

## [0.13.0](https://github.com/Mondarth/EMMA/compare/extension-v0.12.0...extension-v0.13.0) (2026-11-21)

### Features

* **setup:** hide Foundry's progress bars while EMMA works ([1be02bd](https://github.com/Mondarth/EMMA/commit/1be02bda78dc6508914ef22b451738ba003b5889)), closes [#progress](https://github.com/Mondarth/EMMA/issues/progress)

### Bug Fixes

* **setup:** never fail a world's plan on a module it ignores ([9d27f18](https://github.com/Mondarth/EMMA/commit/9d27f18c773048f6540877c5db5965bc662ed1ac))

## [0.12.0](https://github.com/Mondarth/EMMA/compare/extension-v0.11.3...extension-v0.12.0) (2026-11-19)

### Features

* **extension:** sign in to EMMA's catalogue, and ask it as the user ([bd78082](https://github.com/Mondarth/EMMA/commit/bd780829356059c67e51d7c960b7517b5e5784c2))

## [0.11.3](https://github.com/Mondarth/EMMA/compare/extension-v0.11.2...extension-v0.11.3) (2026-11-16)

### Bug Fixes

* **extension:** take the add-on AMO signed before when signing again ([9401cda](https://github.com/Mondarth/EMMA/commit/9401cda9e55d59809ce9763c02088275ca3d4cda))

## [0.11.2](https://github.com/Mondarth/EMMA/compare/extension-v0.11.1...extension-v0.11.2) (2026-11-15)

### Bug Fixes

* **setup:** suggest what fits Foundry's answer when an install fails ([e5b7a7c](https://github.com/Mondarth/EMMA/commit/e5b7a7c8d6a7894a99caf1e28872fc92c309ea06))

## [0.11.0](https://github.com/Mondarth/EMMA/compare/extension-v0.10.0...extension-v0.11.0) (2026-11-14)

### Features

* **setup:** say why no working setup was found for a world ([dea5dd0](https://github.com/Mondarth/EMMA/commit/dea5dd0d9b418bea451988844fb05984d661e301))

### Bug Fixes

* **setup:** keep each plan row's name and manifest URL on one line ([7f5e622](https://github.com/Mondarth/EMMA/commit/7f5e622a0f080d96f22eb512053e110f46a2dcea))

## [0.10.0](https://github.com/Mondarth/EMMA/compare/extension-v0.9.0...extension-v0.10.0) (2026-11-14)

### Features

* **setup:** offer versions that are not on Foundry's listing ([43879b4](https://github.com/Mondarth/EMMA/commit/43879b46eb8f39760317ff76687eec6a26e97316))

## [0.9.0](https://github.com/Mondarth/EMMA/compare/extension-v0.8.0...extension-v0.9.0) (2026-11-12)

### Features

* **setup:** let an installed package be installed again by manifest ([20fbdd4](https://github.com/Mondarth/EMMA/commit/20fbdd4e5f64198b414a2bf0f184b963ab1c4c74))

### Bug Fixes

* **extension:** finish activating a server in the background ([5fbb025](https://github.com/Mondarth/EMMA/commit/5fbb0255eebac0c8a575d55e0aace5f786d56baf))
* **setup:** bring the plan's steps into view as a run starts ([7606293](https://github.com/Mondarth/EMMA/commit/7606293291a8144bbb0c7687108e8010f0bb6a51))
* **setup:** keep an open version list with its button on scrolling ([4025478](https://github.com/Mondarth/EMMA/commit/4025478f547d9e2240f2937292ead538e4e1649c))
* **setup:** show a long plan's run order at its top on Run plan ([7608f16](https://github.com/Mondarth/EMMA/commit/7608f1682d435173335c85761ddc297bdb85c4d4))
* **setup:** show Analyzing each time the window opens ([060548d](https://github.com/Mondarth/EMMA/commit/060548d8f8fda4931040a345814a557cad013db0))

## [0.8.0](https://github.com/Mondarth/EMMA/compare/extension-v0.7.1...extension-v0.8.0) (2026-11-10)

### Features

* **setup:** show a pin's note beside it on its line in the plan ([0099820](https://github.com/Mondarth/EMMA/commit/009982064c9a331392ca2a675fd916c072627ddf))
* **setup:** take a note on what is pinned, locked or ignored ([3b80062](https://github.com/Mondarth/EMMA/commit/3b80062af64b09c57dd94e0767d90c3564d8d1f6))

### Bug Fixes

* **setup:** unpin a package on locking it, so a lock comes first ([2d187ca](https://github.com/Mondarth/EMMA/commit/2d187ca8f8296b4aac113d5c1f631f4763bc2736))

## [0.7.1](https://github.com/Mondarth/EMMA/compare/extension-v0.7.0...extension-v0.7.1) (2026-11-10)

### Performance Improvements

* **setup:** keep the search, and its planner, when nothing changed ([d3acf70](https://github.com/Mondarth/EMMA/commit/d3acf7013662efb95ff687d7a0bb482f102c0f12))

## [0.7.0](https://github.com/Mondarth/EMMA/compare/extension-v0.6.1...extension-v0.7.0) (2026-11-08)

### Features

* **setup:** name a pin in the way of a choice as pinned ([7925eae](https://github.com/Mondarth/EMMA/commit/7925eae34da43ec0c8cc242a34d2d59ec15a7129))
* **setup:** pin versions in every plan, a softer lock ([6c091e7](https://github.com/Mondarth/EMMA/commit/6c091e7574405b554771cffc29d696d05f0eab3c))

## [0.6.1](https://github.com/Mondarth/EMMA/compare/extension-v0.6.0...extension-v0.6.1) (2026-11-07)

### Bug Fixes

* **setup:** name a package not installed as the catalogue does ([387be99](https://github.com/Mondarth/EMMA/commit/387be9927232b32f80adc8203b549a5ddfd3d030))

## [0.6.0](https://github.com/Mondarth/EMMA/compare/extension-v0.5.0...extension-v0.6.0) (2026-11-07)

### Features

* **setup:** list what is locked and ignored under Plan Updates ([3b09549](https://github.com/Mondarth/EMMA/commit/3b095491f00c3ff3aa7af094cb385be8e7239724))
* **setup:** show each package's latest version known in its panel ([b3efd33](https://github.com/Mondarth/EMMA/commit/b3efd33eab53ac6a4c3e4e909f343973f6144ec2))

### Bug Fixes

* **setup:** give the locked and ignored lists half the width each ([5533352](https://github.com/Mondarth/EMMA/commit/553335234088aa6e95fd7384e36f16c4bfe87a87))
* **setup:** put more space between the two lists under Plan Updates ([be4bc12](https://github.com/Mondarth/EMMA/commit/be4bc12bcb4e693e050679add320fc23cfcb0215))

## [0.5.0](https://github.com/Mondarth/EMMA/compare/extension-v0.4.0...extension-v0.5.0) (2026-11-07)

### Features

* **setup:** ignore a phantom module a world records ([75e2dc3](https://github.com/Mondarth/EMMA/commit/75e2dc3bdfb26bd8d0d340d75e55ef01acac0b10))
* **setup:** plan updates just below the root's actions, with more space ([1f2a75f](https://github.com/Mondarth/EMMA/commit/1f2a75fdfb782c06da45a9b9f3d48a8a82246569))
* **setup:** put a panel's actions together, just below its title ([9e97bd7](https://github.com/Mondarth/EMMA/commit/9e97bd7c471cc8aab429a519752cc79e59e38b07))
* **setup:** say in its panel what holds back a package's update ([4da5edc](https://github.com/Mondarth/EMMA/commit/4da5edc1fb4470740b93168fb2598c03b6c89f50))
* **setup:** show EMMA analyzing, large, while its window opens ([51dbb90](https://github.com/Mondarth/EMMA/commit/51dbb90a83950cc20e025317549c3635a284421e))
* **setup:** show the worlds on a branch of their own in the tree ([4841e58](https://github.com/Mondarth/EMMA/commit/4841e58d1e70ac1877aba72d4b86071a8f9bd826))
* **setup:** strike through an update the plan cannot take as it stands ([7323d93](https://github.com/Mondarth/EMMA/commit/7323d9382c4d7eed6a3a1eca9198db2ac77b3691))

### Bug Fixes

* **setup:** draw what shows EMMA busy before its work starts ([0466598](https://github.com/Mondarth/EMMA/commit/046659862037e8453c608523fc450afb72f2fafe))
* **setup:** space the panel's sections apart, not their headings ([718d305](https://github.com/Mondarth/EMMA/commit/718d305318133197558cd3e447b85c395441658f))

## [0.4.0](https://github.com/Mondarth/EMMA/compare/extension-v0.3.0...extension-v0.4.0) (2026-11-07)

### Features

* **setup:** install several packages at once, each after what it needs ([8d73a21](https://github.com/Mondarth/EMMA/commit/8d73a211247b221be5a78d79f04eea4a4c3467b2))
* **setup:** mark a package installed anew below its newest in the plan ([6330100](https://github.com/Mondarth/EMMA/commit/63301003f8f4b8add355224b8b7103c80c55a134))
* **setup:** say why a version is taken, and why a step failed ([2fa8c8c](https://github.com/Mondarth/EMMA/commit/2fa8c8c1fa7ea967acb96adeb939ea464adca3c7))
* **setup:** show how far each install has got as the plan runs ([f002eff](https://github.com/Mondarth/EMMA/commit/f002eff07fe2b460a72b344b36c6d1d1fa7c5bab))
* **setup:** show what EMMA is doing over the item it works on ([5b59c45](https://github.com/Mondarth/EMMA/commit/5b59c456cb9041a435bc74376a0b9b8a650859ee))

### Bug Fixes

* **setup:** end a step's run with its own green bar, not another ([01d336d](https://github.com/Mondarth/EMMA/commit/01d336d2f399901af9f5259b20ccff421f60d27e))
* **setup:** fold versions refused alike though each names itself ([ea5d32a](https://github.com/Mondarth/EMMA/commit/ea5d32a5334c7c1e29fd48e9b2202ca2a4316bdb))
* **setup:** keep what EMMA is busy with in sight long enough to see ([005caee](https://github.com/Mondarth/EMMA/commit/005caeec6028b03bb633817eeef48def8b2c351f))
* **setup:** open a version list at once, checking, not after the check ([34a91c3](https://github.com/Mondarth/EMMA/commit/34a91c333cda6d5b141b3a6d8ad6126c1997587f))

## [0.3.0](https://github.com/Mondarth/EMMA/compare/extension-v0.2.1...extension-v0.3.0) (2026-11-06)

### Features

* **module:** drop the version lookup proxy ([9802b80](https://github.com/Mondarth/EMMA/commit/9802b8020cba1b442d0ac072ef23f19ac98adf05))
* **module:** give the catalogue's version 2 in the setup kit ([a8c8af2](https://github.com/Mondarth/EMMA/commit/a8c8af28ae4c17e0d3cbfa5e4bafca90d1f6e441))
* **setup:** find updates with one catalogue lookup, and no proxy ([0f90ccd](https://github.com/Mondarth/EMMA/commit/0f90ccd0234c2f5884869f4eea876f8bb09ff9cd))
* **setup:** keep the plan as it runs, to resume it ([0dddfa5](https://github.com/Mondarth/EMMA/commit/0dddfa590bccbbbd52f77fce745f150c5de67a76))
* **setup:** read the Install listing from the catalogue ([235a847](https://github.com/Mondarth/EMMA/commit/235a8474adb8c7047e9d6311f068fcc4a80c6992))
* **setup:** say how fresh the catalogue is, and let the user check live ([8ef1499](https://github.com/Mondarth/EMMA/commit/8ef14990e35952d87c8bba0506829b1ccdd41108))

### Bug Fixes

* **setup:** say what planning the best versions came to ([c90fe4b](https://github.com/Mondarth/EMMA/commit/c90fe4b41f3fdfae23847107d37ab5d01795fa41))

## [0.2.1](https://github.com/Mondarth/EMMA/compare/extension-v0.2.0...extension-v0.2.1) (2026-11-04)

### Bug Fixes

* **setup:** import the setup kit from an absolute URL ([a8caa17](https://github.com/Mondarth/EMMA/commit/a8caa17d8838e28f51d1cd0a05a77754c6fd615e))
* **setup:** judge versions with the modules they newly require ([261bfb6](https://github.com/Mondarth/EMMA/commit/261bfb667908fb2572bc7f186ee8f50031faf792))

## [0.2.0](https://github.com/Mondarth/EMMA/compare/extension-v0.1.1...extension-v0.2.0) (2026-11-04)

### Features

* **core:** define the setup kit the EMMA extension takes from EMMA ([c33d26f](https://github.com/Mondarth/EMMA/commit/c33d26f3668dea41d6f08478733fd032b3ac8f32))
* **module:** give the setup kit how EMMA badges a version ([c758a82](https://github.com/Mondarth/EMMA/commit/c758a82c576969b30ab70cdf66dcaa29797dbfca))
* **module:** tell the GM what changed since the world last ran ([3d7a790](https://github.com/Mondarth/EMMA/commit/3d7a7900def82dc2b5e0fa246abd10b12b2c64b9))
* **setup:** add an ignore toggle for worlds, systems and modules ([098b25c](https://github.com/Mondarth/EMMA/commit/098b25c1d2a8d5e462c562bdb071bd6fd4dfc945))
* **setup:** add packages to install by checkbox, with titles as drawers ([f2bc3cd](https://github.com/Mondarth/EMMA/commit/f2bc3cdb874a0611d85858033c3bc2516d786724))
* **setup:** bring in the modules a module recommends, as wanted ([164f30b](https://github.com/Mondarth/EMMA/commit/164f30b8eb8f2b7934c5749a8cb08e5925c17e72))
* **setup:** colour Update mode's versions by EMMA's badges ([414f356](https://github.com/Mondarth/EMMA/commit/414f3562874616ba1dda3a82df2bc610099dbee4))
* **setup:** explain the versions looked at and chosen in the panel ([a549b2e](https://github.com/Mondarth/EMMA/commit/a549b2ef0ba927a2e055849f2781b0ea7b25359d))
* **setup:** explain what versions need, and why updates are blocked ([bb6f78d](https://github.com/Mondarth/EMMA/commit/bb6f78d0ab269c26da4d16ee066cad0fe87dac42))
* **setup:** filter the install list and show each package's details ([4402b5d](https://github.com/Mondarth/EMMA/commit/4402b5d9c4c8c1a044ea15ebbbd4a41057450f8e))
* **setup:** filter the modules to install by their tags ([982ad78](https://github.com/Mondarth/EMMA/commit/982ad788bccb16de362c3688f9c0fbbf6563683e))
* **setup:** find in the tree by typing, and link panels to it ([3d97615](https://github.com/Mondarth/EMMA/commit/3d97615556ea1007b849dbae41d2151b4d667ec9))
* **setup:** find updates, and plan the versions chosen in Update mode ([ef32fa4](https://github.com/Mondarth/EMMA/commit/ef32fa48c5f23a30f0bfeaac29f3b69ccd4554af))
* **setup:** install a package from a manifest URL, or against advice ([a188a8a](https://github.com/Mondarth/EMMA/commit/a188a8a5e41cf62a921f3dab1f9ada2bd910cec0))
* **setup:** install and update from a "latest" manifest ([027fa0d](https://github.com/Mondarth/EMMA/commit/027fa0d873dfae47794dd613cdf89cf0785ab1b5))
* **setup:** install game systems and modules anew from the plan ([7493950](https://github.com/Mondarth/EMMA/commit/74939505897b59138fb99e2b41f87580e115187a))
* **setup:** list what a module to install requires and recommends ([5bbabf9](https://github.com/Mondarth/EMMA/commit/5bbabf9bff3fedfa81a710dd6a0ca31eebad920e))
* **setup:** lock Foundry VTT at its build in EMMA ([84033ee](https://github.com/Mondarth/EMMA/commit/84033ee32054c97d6ecea2b558a785ca81ac2301))
* **setup:** lock versions with no manifest of their own ([dea3095](https://github.com/Mondarth/EMMA/commit/dea3095b5960d064279da5a4e98187788eb9463b))
* **setup:** look up releases through EMMA's default proxy ([580d83e](https://github.com/Mondarth/EMMA/commit/580d83e0a092139995c919a6b266eca640d8d247))
* **setup:** mark collapsed tree rows that hide an update ([0405305](https://github.com/Mondarth/EMMA/commit/04053050f75138b0bf80a9af2805cf211ee2b12c))
* **setup:** mark Foundry VTT's row when it cannot update in place ([a8f2b4b](https://github.com/Mondarth/EMMA/commit/a8f2b4bdf84af00c6b60ec030d6f7de625484f3e))
* **setup:** mark the modules a world uses as in use, in their groups ([b85dd40](https://github.com/Mondarth/EMMA/commit/b85dd4029f348612e4656e3c3cc1552198c57e32))
* **setup:** name the scope of the modules a group offers to install ([a240c70](https://github.com/Mondarth/EMMA/commit/a240c70963c5a9cbd772a2208bb12b1483cc1858))
* **setup:** offer a snapshot and world backups first in the plan ([9830e40](https://github.com/Mondarth/EMMA/commit/9830e40030735b18eaf851bd743669441581b8a8))
* **setup:** offer Foundry VTT updates through EMMA's proxy ([5656f90](https://github.com/Mondarth/EMMA/commit/5656f90c8a708fed8c75e96afdb8d742d021629d))
* **setup:** offer the newest build of Foundry VTT's generation ([88042f2](https://github.com/Mondarth/EMMA/commit/88042f2189e0e040ab7de96b2e72400b91f4f9eb))
* **setup:** offer to limit the best versions to what worlds use ([e4889f0](https://github.com/Mondarth/EMMA/commit/e4889f0737a6482d3d6479dbac0377072e184f22))
* **setup:** offer versions always, and drop the Update button ([01eeb57](https://github.com/Mondarth/EMMA/commit/01eeb5753f66a217c2bf122a6a8c67189f0d1140))
* **setup:** open EMMA's window where it was last left ([c8a899c](https://github.com/Mondarth/EMMA/commit/c8a899cdcec2e18404897285302610b2a8b4b5f6))
* **setup:** order the plan as it is to be installed ([5b3df06](https://github.com/Mondarth/EMMA/commit/5b3df0692124ff3a1b8eeb7b202c87977aaa649e))
* **setup:** pin locked packages, and guard Foundry's uninstall and lock ([51ed18e](https://github.com/Mondarth/EMMA/commit/51ed18ec3852edcf1320d379d5cc078c912f56d5))
* **setup:** plan the best versions of all packages at once ([4e92bbd](https://github.com/Mondarth/EMMA/commit/4e92bbd183f3921c0135ad9a4dc3855b72ff5be8))
* **setup:** plan updates as one coherent set ([ba7606c](https://github.com/Mondarth/EMMA/commit/ba7606c3c51ce2e57c8e19f9851ce086e8eec78f))
* **setup:** run the update plan ([bc3cec9](https://github.com/Mondarth/EMMA/commit/bc3cec9dcfdf8bf94cdde5b80a4ca6271b939cc7))
* **setup:** say a module is active in a world, not run by it ([4f6c960](https://github.com/Mondarth/EMMA/commit/4f6c96049d6bd4f3a2f21bcd624544774efbd84f))
* **setup:** say a version is in use, and mark what the plan changes ([bd800d8](https://github.com/Mondarth/EMMA/commit/bd800d8266021b187c15848c56694dbbffc00279))
* **setup:** say what a change is needed through ([f4e1579](https://github.com/Mondarth/EMMA/commit/f4e157944b1f9273632ec4654ad8c3f7480d9a46))
* **setup:** scroll a group's list past ten entries ([2d60ca6](https://github.com/Mondarth/EMMA/commit/2d60ca6b4303c3b3f7e49776855b8a0fe6ad86a4))
* **setup:** show more of the install list as it is scrolled ([c532c6a](https://github.com/Mondarth/EMMA/commit/c532c6a42d8dc55b1101aec7bc23417ca1d44a7b))
* **setup:** show the game system version each world last ran with ([7dbdd0f](https://github.com/Mondarth/EMMA/commit/7dbdd0f81c711cb39c053ee87791a9459208bbc7))
* **setup:** show the installation by game system and by module ([bacdfe5](https://github.com/Mondarth/EMMA/commit/bacdfe5c44ac3ecc5f48944a0a610913598c2c0b))
* **setup:** show the manifest URL that installs each version planned ([4226bf3](https://github.com/Mondarth/EMMA/commit/4226bf317ea7f39720fbdc70da37b35f072c9ef9))
* **setup:** show the packages the plan installs in the tree, pending ([443d833](https://github.com/Mondarth/EMMA/commit/443d83370df11b79730f8f8b202aa67c9f46abfd))
* **setup:** show the updates EMMA cannot offer, and why ([1d13f12](https://github.com/Mondarth/EMMA/commit/1d13f12384eeb621ac302ee71c20030d598e1ad0))
* **setup:** take a change out of the plan from its row ([77a37b0](https://github.com/Mondarth/EMMA/commit/77a37b0bbcd21cb93e220d3d1760afc499fd801d))
* **setup:** take the resolver from the EMMA module's setup kit ([5f1ffc9](https://github.com/Mondarth/EMMA/commit/5f1ffc9b784efbbe432c14b0f14ddd301bf5707a))
* **setup:** uninstall game systems and modules from the plan ([8349b7b](https://github.com/Mondarth/EMMA/commit/8349b7b5b7f02ed5b4a2466b535b13d9fe242e4d))
* **setup:** warn before updating Foundry VTT in place, and offer it ([0fec105](https://github.com/Mondarth/EMMA/commit/0fec105247215554f90ea8c22efc7fe64d1033c0))
* **setup:** warn of the alpha, and have it acknowledged before a run ([8090d91](https://github.com/Mondarth/EMMA/commit/8090d91781b40e64ef0eceb29055368949712d37))

### Bug Fixes

* **setup:** bring in the needs of modules active in no world ([67ad52c](https://github.com/Mondarth/EMMA/commit/67ad52cdfc6d948fcaaf487726c13f80f165b1d6))
* **setup:** find a package to install by its listed manifest URL ([839e4f3](https://github.com/Mondarth/EMMA/commit/839e4f31ebc10ca80a9bbe4dde9e985992f547d5))
* **setup:** fix installed recommendations, and say why one is refused ([dd6b6e5](https://github.com/Mondarth/EMMA/commit/dd6b6e51101f24019e7e10f167a04082ce514476))
* **setup:** keep the plan's buttons in view, and clear a run's status ([0edd36b](https://github.com/Mondarth/EMMA/commit/0edd36bc4d9ff5ab85936e66f13e92203df87f22))
* **setup:** keep the versions chosen, and lock what they rule out ([07e1b83](https://github.com/Mondarth/EMMA/commit/07e1b83fbfa421fef92fa8a18c037d76a20b1ca7))
* **setup:** keep what another change needs locked in when one goes ([d5e1ff7](https://github.com/Mondarth/EMMA/commit/d5e1ff7307cb3b3185292c86423ccb41c62a1f50))
* **setup:** let the scrolling group list be focused without a warning ([458f05d](https://github.com/Mondarth/EMMA/commit/458f05d246c349f4753838d45928cd9e0735cf7b))
* **setup:** link changes only where a relationship breaks ([6469ad4](https://github.com/Mondarth/EMMA/commit/6469ad45f7d31bf2ab713c000d84c60a1e9692d9))
* **setup:** list the worlds that will need a module when next run ([fe2e89e](https://github.com/Mondarth/EMMA/commit/fe2e89ea231c4b0ee5097914f13540bfe4109c9c))
* **setup:** name each change a change is needed through, not one way ([1acecd5](https://github.com/Mondarth/EMMA/commit/1acecd5f2465a4a61eb42331f567b53b8a5dd34e))
* **setup:** name what comes in on a recommendation by its title ([c4140bc](https://github.com/Mondarth/EMMA/commit/c4140bcf8184aac90de06fdc602151d584598910))
* **setup:** offer the modules for a game system the plan installs ([e1c8725](https://github.com/Mondarth/EMMA/commit/e1c8725aa9e10ffbf9e6af4a12d1fcb0bdcf3101))
* **setup:** offer the version from each package's own manifest ([d8cfaf7](https://github.com/Mondarth/EMMA/commit/d8cfaf73bdcbf9bcbc92c9f5ecd30086bd243efd))
* **setup:** say what a change of Foundry VTT is needed through ([4458e72](https://github.com/Mondarth/EMMA/commit/4458e72102b71698dd6b3a8d5f7aa4dcd018f5eb))
* **setup:** say why a manifest URL could not be read ([797b2aa](https://github.com/Mondarth/EMMA/commit/797b2aa39c1233003e1f6939fc42dc030fc8a08d))
* **setup:** show one tooltip, not the browser's as well as Foundry's ([f90ac4e](https://github.com/Mondarth/EMMA/commit/f90ac4e07cc6d697c2ee428450e292956b5526ed))
* **setup:** take a change in a ring out with the changes it needs ([45b3fab](https://github.com/Mondarth/EMMA/commit/45b3fab3933b84ef20f6e1b23dc415ad92e0bbcc))

## [0.1.1](https://github.com/Mondarth/EMMA/compare/extension-v0.1.0...extension-v0.1.1) (2026-10-29)

### Bug Fixes

* **extension:** name the extension's scripts from its root ([231cc84](https://github.com/Mondarth/EMMA/commit/231cc84c493c2e9a542cb513fc49ab6c9c782038))
* **extension:** require Firefox 157, the oldest seen to run EMMA ([dbaea99](https://github.com/Mondarth/EMMA/commit/dbaea9932635c3549721f9290fb002917a776096))
