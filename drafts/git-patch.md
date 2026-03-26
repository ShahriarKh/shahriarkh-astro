---
title: Using git patch # change title
slug: git-patch
---

<!-- ## Use-cases -->

Imagine you just lost access to your central repo. This could be due to GitHub or your self-hosted Gitlab instance being down, a network problem on your side, restrictions or any other similar scenario. In this case, regular `fetch`, `pull` and `push` commands won't work; simply because they need something to communicate to.

</br>

Thankfully, there's a native git solution for this. 
~~ you can use git diff patch, but there's a simpler thing git format-patch source..target ~~
In the docs, it's mentioned that you can use this to send commits via email [git docs] 😬😷 It may sound ancient, but just because something was created in the past doesn't mean it's of no good use.

<!-- ## Steps -->

```js title="bbb.tsx" {1, 6-7}
salam = 12

for bbb in range():
  print('aaa')

def hello_mofos(saasd=12):
  print('wtf you say?')
  x = 5 * 12
```


<!-- ### 1. Creating -->

## Preparing Patch files

Assuming you are on the `main` branch, you can create patch files using `format-patch` command:

```bash
git format-patch origin/main..HEAD
```

or you can use:

```bash
git format-patch -n HEAD
```

This will give you some files for each commit, starting from `origin/main` to `HEAD`. The files have names like `0001-commit-name.patch`, `0002-another-commit.patch` and so on...

### 2. Applying

Download the files and put them in the target directory.
Then apply the commits using `am` command:

```bash
git am *.patch
```

If you prefer to go one by one, you can specify the patch name:

```bash
git am 0001_my_commit_name.patch
```

#### Linux vs Windows

If you are trying to apply patches created on a linux machine to a Windows machine (or vice versa), you may face warnings complaining about whitespace changes and different EOF (end of file) sequences.


```bash
Applying: my commit name
.git/rebase-apply/patch:276: trailing whitespace.
    some part of the code
.git/rebase-apply/patch:124: new blank line at EOF.
+
.git/rebase-apply/patch:150: new blank line at EOF.
+
error: patch failed: components/Button.tsx:1
error: components/Button.tsx: patch does not apply
.git/rebase-apply/patch:513: new blank line at EOF.
+
.git/rebase-apply/patch:528: new blank line at EOF.
+
Patch failed at 0001 my commit name
hint: Use 'git am --show-current-patch=diff' to see the failed patch
hint: When you have resolved this problem, run "git am --continue".
hint: If you prefer to skip this patch, run "git am --skip" instead.
hint: To restore the original branch and stop patching, run "git am --abort".
hint: Disable this message with "git config advice.mergeConflict false"  
```

Sometimes, this may go further and prevent the patch from being applied.
A simple workaround is to use two flags that ignore whitespaces and line stuff:
```bash
git am --ignore-space-change --ignore-whitespace *.patch
```

### 3. Fixing HEAD

```bash
git fetch
git reset --hard origin/main
```