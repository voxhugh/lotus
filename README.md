# Git



### 仓库

| 命令                | 说明         |
| ------------------- | ------------ |
| `git init`          | 初始化仓库   |
| `git clone` \<url\> | 克隆远程仓库 |



### 配置

| 命令                       | 说明            |
| -------------------------- | --------------- |
| `git config --list`        | 显示当前Git配置 |
| `git config -e` [--global] | 编辑Git配置文件 |



### 文件

| 命令                                  | 说明                      |
| ------------------------------------- | ------------------------- |
| `git add` \<file1\> [file2] [dir] ... | 添加指定文件到 *暂存区*   |
| `git add` .                           | 添加全部文件到 *暂存区*   |
| `git add -p`                          | 逐块确认并暂存改动        |
| `git rm` \<file1\> [file2] ...        | 删除文件并更新 *暂存区*   |
| `git rm --staged` \<file\>            | 取消追踪，保留工作区文件  |
| `git mv` \<file-old\> \<file-new\>    | 重命名文件并更新 *暂存区* |



### 提交

| 命令                                        | 说明                              |
| ------------------------------------------- | --------------------------------- |
| `git commit -m` \<message\>                 | 提交 *暂存区* 到 *仓库区*         |
| `git commit` \<file1\> ... `-m` \<message\> | 提交 *暂存区* 指定文件到 *仓库区* |
| `git commit --amend -m` \<message\>         | 修正最近一次提交                  |
| `git rebase -i` \<commit\>                  | 交互式整理提交历史                |

> Conventional Commits: `<type>[scope][!]: <description>`, e.g. `feat(parser): add ability to parse arrays`
>
> `feat`, `fix`, `refactor`, `perf`, `docs`, `style`, `test`, `build`, `ci`, `chore`, `revert`
>
> 新功能，修复，重构，性能，文档，格式，测试，构建，CI，维护，回退



### 分支

| 命令                                         | 说明                         |
| -------------------------------------------- | ---------------------------- |
| `git branch`                                 | 列出所有本地分支             |
| `git branch -r`                              | 列出所有远程分支             |
| `git branch -a`                              | 列出所有远近分支             |
| `git branch` \<branch\>                      | 创建分支                     |
| `git switch` \<branch\>                      | 切换分支                     |
| `git switch -c` \<branch\>                   | 创建并切换分支               |
| `git switch` -                               | 切换到上一个分支             |
| `git branch -u` \<branch\> \<remote-branch\> | 设置上游跟踪分支             |
| `git merge` \<branch\>                       | 合并分支到当前分支           |
| `git cherry-pick` \<commit\>                 | 摘取指定提交的改动到当前分支 |
| `git branch -d` \<branch\>                   | 删除分支                     |



### 标签

| 命令                                           | 说明         |
| ---------------------------------------------- | ------------ |
| `git tag`                                      | 列出所有标签 |
| `git tag` \<tag\> [commit]                     | 创建轻量标签 |
| `git tag -a` \<tag\> [commit] `-m` \<message\> | 创建附注标签 |
| `git push` \<remote\> \<tag\>                  | 推送指定标签 |
| `git push` [remote] `--tags`                   | 推送所有标签 |
| `git tag -d` \<tag\>                           | 删除本地标签 |
| `git push` [remote] `-d` \<tag\>               | 删除远程标签 |

> SemVer: MAJOR.MINOR.PATCH, e.g. v1.2.3, 即 破坏.新增.修复



### 信息

| 命令                                     | 说明                             |
| ---------------------------------------- | -------------------------------- |
| `git status`                             | 查看文件状态                     |
| `git log`                                | 查看提交历史                     |
| `git log --oneline --graph -n` \<count\> | 单行图形化提交史                 |
| `git blame` \<file\>                     | 查看文件每行的提交归属           |
| `git diff`                               | 比较 *工作区* 与 *暂存区* 的差异 |
| `git diff --staged` [file]               | 比较 *暂存区* 与 HEAD 的差异     |
| `git diff` HEAD                          | 比较 *工作区* 与 HEAD 的差异     |
| `git diff` \<commit1\> \<commit2\>       | 比较两个提交的差异               |
| `git diff` \<branch1\>`...`\<branch2\>   | 比较自公共祖先后的差异           |
| `git show --stat` \<commit\>             | 查看提交信息与改动统计           |
| `git reflog`                             | 查看 HEAD 移动历史               |



### 同步

| 命令                                   | 说明                   |
| -------------------------------------- | ---------------------- |
| `git fetch` [remote]                   | 拉取远程更新           |
| `git remote add` \<shortname\> \<url\> | 添加远程仓库           |
| `git pull` \<remote\> \<branch\>       | 拉取远程更新并合并     |
| `git push` \<remote\> \<branch\>       | 推送本地提交到远程仓库 |
| `git push -f` [remote]                 | 强制推送当前分支       |



### 撤销

| 命令                            | 说明                         |
| ------------------------------- | ---------------------------- |
| `git restore` \<file\>          | 恢复 *工作区* 指定文件       |
| `git restore` .                 | 恢复 *工作区* 全部文件       |
| `git restore --staged` \<file\> | 取消 *暂存区* 指定文件       |
| `git reset --hard` \<commit\>   | 重置到指定提交并丢弃本地改动 |
| `git revert` \<commit\>         | 生成反向提交，撤销指定提交   |
| `git stash -m` \<message\>      | 暂存改动并添加说明           |
| `git stash pop`                 | 恢复暂存改动并删除记录       |



---



### 主流程

```bash
git clone <repo>
cd <repo>

git fetch origin
git switch -c dev origin/main

# development...

git fetch origin
git rebase -i origin/main
git push -u origin dev

# PR: Rebase and merge
git switch main && git pull && git branch -d dev
```

