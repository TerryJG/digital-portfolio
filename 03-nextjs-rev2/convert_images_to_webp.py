import os
import subprocess
from pathlib import Path
import shutil

class colors:
    """Class to hold ANSI escape codes for colored terminal output."""
    BOLD = "\033[1m"
    SUCCESS = "\033[1;32m"  # Light Green
    WARNING = "\033[0;33m"  # Brown
    DANGER = "\033[1;31m"   # Light Red
    LIGHT_CYAN = "\033[1;36m"
    END = '\033[0m'

def convert_image_to_webp(input_path: Path, output_path: Path, quality: int = 80):
    """
    Convert an image to WebP format using FFmpeg.

    :param input_path: Path to the input image.
    :param output_path: Path for the output WebP image.
    :param quality: Quality for the WebP conversion (0-100).
    """
    command = [
        'ffmpeg',
        '-i', str(input_path),
        '-c:v', 'libwebp',
        '-q:v', str(quality),
        '-y',  # Overwrite output file if it exists
        str(output_path)
    ]
    # Hide ffmpeg output for a cleaner log, show it on error
    subprocess.run(command, check=True, capture_output=True, text=True)

def main():
    """
    Main function to find, convert, and delete images.
    """
    print(colors.BOLD + "Starting image conversion to WebP..." + colors.END)

    # 1. Check for FFmpeg dependency
    if not shutil.which('ffmpeg'):
        print(f"{colors.DANGER}[!] FFmpeg is not installed or not in your system's PATH.{colors.END}")
        print("Please install FFmpeg to continue.")
        return

    # 2. Define paths and constants
    project_root = Path.cwd()
    content_dir = project_root / 'src'
    IMAGE_QUALITY = 95
    
    # Supported image formats to convert FROM
    image_extensions = ('.jpg', '.jpeg', '.png', '.gif', '.bmp', '.tiff')
    
    if not content_dir.is_dir():
        print(f"{colors.DANGER}[!] The '{content_dir.name}' directory was not found in {project_root}{colors.END}")
        return

    print(f"Scanning for images in: {colors.LIGHT_CYAN}{content_dir}{colors.END}\n")

    # 3. Counters for the summary
    converted_count = 0
    failed_count = 0

    # 4. Find and process all matching image files recursively
    # .rglob('*') is used to search recursively through all subdirectories
    for file_path in content_dir.rglob('*'):
        if file_path.is_file() and file_path.suffix.lower() in image_extensions:
            input_path = file_path
            output_path = input_path.with_suffix('.webp')
            
            print(f"Converting: {input_path.relative_to(project_root)}")
            
            try:
                # Attempt to convert the image
                convert_image_to_webp(input_path, output_path, IMAGE_QUALITY)
                print(f"{colors.SUCCESS}  -> Converted successfully.{colors.END}")
                
                # If conversion is successful, delete the original file
                os.remove(input_path)
                print(f"{colors.WARNING}  -> Original file deleted.{colors.END}")
                converted_count += 1
                
            except subprocess.CalledProcessError as e:
                print(f"{colors.DANGER}  -> Error converting {input_path.name}: {e.stderr}{colors.END}")
                failed_count += 1
            except Exception as e:
                print(f"{colors.DANGER}  -> An unexpected error occurred with {input_path.name}: {e}{colors.END}")
                failed_count += 1

    # 5. Print final summary
    print("\n" + colors.BOLD + "--- Conversion Summary ---" + colors.END)
    print(f"Successfully converted and replaced: {colors.SUCCESS}{converted_count}{colors.END} files.")
    if failed_count > 0:
        print(f"Failed conversions (originals not deleted): {colors.DANGER}{failed_count}{colors.END} files.")
    print("--------------------------")


if __name__ == "__main__":
    main()