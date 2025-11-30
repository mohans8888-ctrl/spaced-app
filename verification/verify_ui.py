from playwright.sync_api import sync_playwright

def verify_jualjom_landing(page):
    print("Navigating to home page...")
    page.goto("http://localhost:3000")

    print("Waiting for key elements...")
    page.wait_for_selector("text=JualJom")
    page.wait_for_selector("text=Sell Anything")

    print("Taking screenshot of landing page...")
    page.screenshot(path="verification/landing_page.png", full_page=True)
    print("Landing page screenshot saved.")

    print("Navigating to seller registration...")
    page.goto("http://localhost:3000/seller/register")
    page.wait_for_selector("text=Create your store")
    page.screenshot(path="verification/seller_register.png")
    print("Seller registration screenshot saved.")

    print("Navigating to store page...")
    page.goto("http://localhost:3000/store")
    page.wait_for_selector("text=Marketplace")
    page.screenshot(path="verification/store_page.png")
    print("Store page screenshot saved.")

if __name__ == "__main__":
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()
        try:
            verify_jualjom_landing(page)
        except Exception as e:
            print(f"Error: {e}")
        finally:
            browser.close()
