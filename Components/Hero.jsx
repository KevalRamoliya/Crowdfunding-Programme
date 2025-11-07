import React, { useState } from 'react'

const Hero = ({ titleData, createCampaign }) => {

  const [campaign, setCampaign] = useState({
    title: "",
    description: "",
    amount: "",
    deadline: ""
  });

  // const createNewCampaign = async (e) => {
  //   e.preventDefault();
  //   try {
  //     const data = await createCampaign(campaign);
  //   } catch (error) {
  //     console.log(error);
  //   }
  // };
  const createNewCampaign = async (e) => {
    e.preventDefault();
    try {
      await createCampaign(campaign);
      // Reset form after success
      setCampaign({
        title: "",
        description: "",
        amount: "",
        deadline: ""
      });
      alert("Campaign created successfully!");
    } catch (error) {
      if (error.code === 4001) {
        alert("Transaction was cancelled. Please approve the transaction to continue.");
      } else {
        alert(`Error: ${error.message}`);
        console.error("Full error:", error);
      }
    }
  };

  return (
    <div class="relative">
      <span class="coverLine"></span>
      <img src="https://images.pexels.com/photos/3228766/pexels-photo-3228766.jpeg?
        auto=compress&amp;cs=tinysrgb&amp;dpr=2&amp;h=750&amp;w=1260"
        class="absolute inset-0 object-cover w-full h-full" alt='' />
      <div class="relative bg-opacity-75 backgroundMain">
        <svg
          class="absolute inset-x-0 bottom-0 text-white"
          viewBox='0 0 1160 163'
        >
          <path
            fill="currentColor"
            d="M-164 13L-104 39.7C-44 66 76 120 196 141C316 162 436 152 556 119.7C676 88 796 34 916 13C1036 -8 1156 2 1216 7.7L1276 13V162.5H1216C1156 162.5 1036 162.5 916 162.5C796 162.5 676 162.5 556 162.5C436 162.5 316 162.5 196 162.5C76 162.5 -44 162.5 -104 162.5H-164V13Z"
          />
        </svg>
        <div class="relative px-4 py-16 mx-auto overflow-hidden sm:max-w-xl
        md:max-w-full lg:max-w-screen-xl md:px-24 lg:px-8 lg:py-20">
          <div class="flex flex-col items-center justify-between xl:flex-row">

            <div class="w-full max-w-xl mb-12 xl:mb-0 xl:pr-16 xl:w-7/12">
              <h2 class="max-w-lg mb-6 font-sans text-3xl font-bold
              tracking-tight text-white sm:text-5xl sm:leading-none">
                Crypto King <br class="hidden md:block" />
                Crowd Funding CK
              </h2>
              <p class="max-w-xl mb-4 text-base text-gray-200 md:text-lg">
                Sed ut perspiciatis unde omnis iste natus error sit voluptatem
                accusantium doloremque laudan, total rem aperian, eaque ipsa
                quae.
              </p>
              <a
                href="/"
                aria-label=""
                class="inline-flex items-center font-semibold tracking-wider
              transition-colors duration-100 text-teal-accent-400
              hover:text-teal-accent-700 text-gray-200"
              >
                Learn more
                <svg
                  class="inline-block w-3 ml-2"
                  fill='currentColor'
                  viewBox='0 0 12 12'
                >
                  <path d="M9.707,5.293l-5-5A1,1,0,0,0,3.293,1.707L7.586,6,3.293,10.293a1,1,0,1,0,1.414,1.414l5-5A1,1,0,0,0,9.707,5.293Z" />
                </svg>
              </a>
            </div>

            <div class="w-full max-w-xl xl:px-8 xl:w-5/12">
              <div class="bg-white rounded shadow-2xl p-7 sm-p-10">
                <h3 class="mb-4 text-xl font-semibold sm:text-center sm:mb-6
                sm:text-2xl">
                  Campaign
                </h3>
                <form>

                  {/* Firstname */}
                  <div class="mb-1 sm:mb-2">
                    <label
                      htmlFor='firstName'
                      class="inline-block mb-1 font-medium"
                    >
                      Title
                    </label>

                    <input
                      onChange={(e) =>
                        setCampaign({
                          ...campaign,
                          title: e.target.value,

                        })
                      }
                      placeholder='Title'
                      required
                      type="text"
                      class="flex-grow w-full h-12 px-3 mb-2 transition
                        duration-200 bg-white border border-gray-300 rounded
                        shadow-sm appearance-none focus:border-deep-purple-accent-400
                        focus:outline-none focus:shadow-outline"
                      id="firstName"
                      name="firstName"
                    />
                  </div>

                  {/* LastName */}

                  <div class="mb-1 sm:mb-2">
                    <label
                      htmlFor="lastName"
                      class="inline-block mb-1 font-medium"
                    >
                      Description
                    </label>
                    <input
                      onChange={(e) =>
                        setCampaign({
                          ...campaign,
                          description: e.target.value,

                        })
                      }
                      placeholder='Description'
                      required
                      type="text"
                      class="flex-grow w-full h-12 px-3 mb-2 transition
                        duration-200 bg-white border border-gray-300 rounded
                        shadow-sm appearance-none focus:border-deep-purple-accent-400
                        focus:outline-none focus:shadow-outline"
                      id="lastName"
                      name="lastName"
                    />
                  </div>

                  {/* Email */}

                  <div class="mb-1 sm:mb-2">
                    <label
                      htmlFor="email"
                      class="inline-block mb-1 font-medium"
                    >
                      Target Amount
                    </label>
                    <input
                      onChange={(e) =>
                        setCampaign({
                          ...campaign,
                          amount: e.target.value,

                        })
                      }
                      placeholder='Amount'
                      required
                      type="text"
                      class="flex-grow w-full h-12 px-3 mb-2 transition
                        duration-200 bg-white border border-gray-300 rounded
                        shadow-sm appearance-none focus:border-deep-purple-accent-400
                        focus:outline-none focus:shadow-outline"
                      id="email"
                      name="email"
                    />
                  </div>

                  {/* date */}
                  <div class="mb-1 sm:mb-2">
                    <label
                      htmlFor="email"
                      class="inline-block mb-1 font-medium"
                    >
                      Target Amount
                    </label>
                    <input
                      onChange={(e) =>
                        setCampaign({
                          ...campaign,
                          deadline: e.target.value,
                        })
                      }
                      placeholder='Date'
                      required
                      type="date"
                      class="flex-grow w-full h-12 px-3 mb-2 transition
                        duration-200 bg-white border border-gray-300 rounded
                        shadow-sm appearance-none focus:border-deep-purple-accent-400
                        focus:outline-none focus:shadow-outline"
                      id="email"
                      name="email"
                    />
                  </div>

                  {/* Button */}
                  <div class="mt-4 mb-2 sm:mb-4">
                    <button
                      onClick={(e) => createNewCampaign(e)}
                      type='submie'
                      class="inline-flex items-center justify-center w-full h-12
                      px-6 font-medium tracking-wide text-white transition duration-200
                      rounded shadow-md bg-deep-purple-accent0400
                      hover:bg-deep-purple-accent-700 focus:shadow-outline
                      focus:outline-none newColor"
                    >
                      Create Campaign
                    </button>
                  </div>

                  <p class="text-xs text-gray-600 sm:text-sm">
                    Create you Campaign for raise funds
                  </p>

                </form>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div >
  );
};

export default Hero
