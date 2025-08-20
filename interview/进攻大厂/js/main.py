import os

def create_folders_from_file(file_path, base_dir="output"):
    """
    读取文件内容，为每一行创建一个文件夹。

    :param file_path: 包含文件夹名称的文本文件路径
    :param base_dir: 文件夹的根目录
    """
    try:
        # 确保根目录存在
        os.makedirs(base_dir, exist_ok=True)

        with open(file_path, 'r', encoding='utf-8') as file:
            for line in file:
                folder_name = line.strip()
                if folder_name:  # 确保行非空
                    folder_path = os.path.join(base_dir, folder_name)
                    os.makedirs(folder_path, exist_ok=True)
                    print(f"创建文件夹: {folder_path}")
    except Exception as e:
        print(f"发生错误: {e}")

# 使用示例
file_path = "catelog.md"  # 替换为你的文件路径
create_folders_from_file(file_path)
