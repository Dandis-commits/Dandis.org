// Array com todos os modelos de logo ASCII para rotação (Topo)
const asciiLogos = [
    // Modelo 1
    ` ______       ____        __      _   ______      _____    _____ 
(_  __ \\     (    )      /  \\    / ) (_  __ \\    (_   _)  / ____\\
  ) ) \\ \\    / /\\ \\     / /\\ \\  / /    ) ) \\ \\     | |   ( (___  
 ( (   ) )  ( (__) )    ) ) ) ) ) )   ( (   ) )    | |    \\___ \\ 
  ) )  ) )   )    (    ( ( ( ( ( (     ) )  ) )    | |        ) )
 / /__/ /   /  /\\  \\   / /  \\ \\/ /    / /__/ /    _| |__  ___/ / 
(______/   /__(  )__\\ (_/    \\__/    (______/    /_____( /____/  `,

    // Modelo 2
    ` ____   ____   __  _  ____  _   ____ 
| _) \\ / () \\ |  \\| || _) \\| | (_ (_\`
|____//__/\\__\\|_|\\__||____/|_|.__)__)`,

    // Modelo 3
    ` _(\`-\')    (\`-\')  _ <-. (\`-\')_  _(\`-\')     _      (\`-\').->
( (OO ).-> (OO ).-/    \\( OO) )( (OO ).-> (_)     ( OO)_  
 \\    .'_  / ,---.  ,--./ ,--/  \\    .'_  ,-((\`-\')(_)--\\_) 
 '\`''-..__) | \\ /\`.\\ |   \\ |  |  '\`''-..__) | ( OO)/    _ / 
 |  |  ' | '-'|_.' ||  . '|  |) |  |  ' | |  |  )\\_.. \`--. 
 |  |  / :(|  .-.  ||  |\\    |  |  |  / :(|  |_/ .-._)   \\
 |  '-'  / |  | |  ||  | \\   |  |  '-'  / |  |'->\\       /
 \`------'  \`--' \`--'\`--'  \`--'  \`------'  \`--'    \`-----' `,

    // Modelo 4
    ` ______   _______  __    _  ______   ___   _______ 
|      | |   _   ||  |  | ||      | |   | |       |
|  _    ||  |_|  ||   |_| ||  _    ||   | |  _____|
| | |   ||       ||       || | |   ||   | | |_____ 
| |_|   ||       ||  _    || |_|   ||   | |_____  |
|       ||   _   || | |   ||       ||   |  _____| |
|______| |__| |__||_|  |__||______| |___| |_______|`,

    // Modelo 5
    `________                       .___.__         
\\______ \\  _____     ____    __| _/|__|  ______
 |    |  \\ \\__  \\   /    \\  / __ | |  | /  ___/
 |    \`   \\ / __ \\_|   |  \\/ /_/ | |  | \\___ \\ 
/_______  /(____  /|___|  /\\____ | |__|/____  >
        \\/      \\/      \\/      \\/          \\/ `,

    // Modelo 6
    `   __                     
  /  )              /     
 /  / __.  ____  __/ o _  
/__/_(_/|_/ / <_(_/_<_/_)_`,

    // Modelo 7
    `   .-.                         .          
  (_) )-.                     /    .-.    
     /   \\  .-.  .  .-.  .-../     \`-\' .  
    /     \\(  |   )/   )(   /     /   / \\ 
 .-/-.      )\`-\'-\'\'/   (  \`-\'-\'.._.(__./ ._)
(_/  \`----'            \`-           /     `,

    // Modelo 8
    ` ,gggggggggggg,                                                         
dP"""88""""""Y8b,                                    8I                 
Yb,  88       \`8b,                                   8I                 
 \`"  88        \`8b                                   8I   gg            
     88         Y8                                   8I   ""            
     88         d8   ,gggg,gg   ,ggg,,ggg,     ,gggg,8I   gg     ,g,    
     88        ,8P  dP"  "Y8I  ,8" "8P" "8,   dP"  "Y8I   88    ,8'8,   
     88       ,8P' i8'    ,8I  I8   8I   8I  i8'    ,8I   88   ,8'  Yb  
     88______,dP' ,d8,   ,d8b,,dP   8I   Yb,,d8,   ,d8b,_,88,_,8'_   8) 
    888888888P"   P"Y8888P"\`Y88P'   8I   \`Y8P"Y8888P"\`Y88P""Y8P' "YY8P8P`,

    // Modelo 9
    ` ;                                       ;                          
 ED.                                     ED.                        
 E#Wi                     L.             E#Wi                      .
 E###G.                   EW:        ,ft E###G.       t           ;W
 E#fD#W;               .. E##;       t#E E#fD#W;      Ej         f#E
 E#t t##L             ;W, E###t      t#E E#t t##L     E#,      .E#f 
 E#t  .E#K,          j##, E#fE#f     t#E E#t  .E#K,   E#t     iWW;  
 E#t    j##f        G###, E#t D#G    t#E E#t    j##f  E#t    L##Lffi
 E#t    :E#K:     :E####, E#t  f#E.  t#E E#t    :E#K: E#t   tLLG##L 
 E#t   t##L      ;W#DG##, E#t   t#K: t#E E#t   t##L   E#t     ,W#i  
 E#t .D#W;      j###DW##, E#t    ;#W,t#E E#t .D#W;    E#t    j#E.   
 E#tiW#G.      G##i,,G##, E#t     :K#D#E E#tiW#G.     E#t  .D#j     
 E#K##i      :K#K:   L##, E#t      .E##E E#K##i       E#t ,WK,      
 E##D.      ;##D.    L##, ..         G#E E##D.        E#t EG.       
 E#t        ,,,      .,,              fE E#t          ,;. ,         
 L:                                    , L:                         `,

    // Modelo 10
    `      ....                                       ..          .       .x+=:.  
   .xH888888Hx.                                 dF           @88>    z\`    ^% 
 .H8888888888888:                   u.    u.   '88bu.        %8P        .   <k
 888*"""?""*88888X         u      x@88k u@88c. '*88888bu      .       .@8Ned8"
'f     d8x.   ^%88k     us888u.  ^"8888""8888"   ^"*8888N   .@88u   .@^%8888" 
'>    <88888X   '?8  .@88 "8888"   8888  888R   beWE "888L ''888E\` x88:  \`)8b.
 \`:..:\`888888>    8> 9888  9888    8888  888R   888E  888E   888E  8888N=*8888
        \`"*88     X  9888  9888    8888  888R   888E  888E   888E   %8"    R88
   .xHHhx.."      !  9888  9888    8888  888R   888E  888F   888E    @8Wou 9% 
  X88888888hx. ..!   9888  9888   "*88*" 8888" .888N..888    888&  .888888P\`  
 !   "*888888888"    "888*""888"    ""   'Y"    \`"888*""     R888" \`   ^"F    
        ^"***"\`       ^Y"   ^Y'                    ""         ""              `,

    // Modelo 11
    ` _______                             __  __           
/       \\                           /  |/  |          
$$$$$$$  |  ______   _______    ____$$ |$$/   _______ 
$$ |  $$ | /      \\ /       \\  /    $$ |/  | /       |
$$ |  $$ | $$$$$$  |$$$$$$$  |/$$$$$$$ |$$ |/$$$$$$$/ 
$$ |  $$ | /    $$ |$$ |  $$ |$$ |  $$ |$$ |$$      \\ 
$$ |__$$ |/$$$$$$$ |$$ |  $$ |$$ \\__$$ |$$ | $$$$$$  |
$$    $$/ $$    $$ |$$ |  $$ |$$    $$ |$$ |/     $$/ 
$$$$$$$/   $$$$$$$/ $$/   $$/  $$$$$$$/ $$/ $$$$$$$/  `,

    // Modelo 12
    `                                                            
                                                            
                                            ██              
 █████▒                              ██     ██              
 ███████                             ██     ██              
 ██  ▒██▒                            ██                     
 ██   ▒██   ▒████▓   ██░████    ▒███░██   ████      ▒█████░ 
 ██   ░██   ██████▓  ███████▓  ▒███████   ████     ████████ 
 ██    ██   █▒  ▒██  ███  ▒██  ███  ███     ██     ██▒  ░▒█ 
 ██    ██    ▒█████  ██    ██  ██░  ░██     ██     █████▓░  
 ██   ░██  ░███████  ██    ██  ██    ██     ██     ░██████▒ 
 ██   ▒██  ██▓░  ██  ██    ██  ██░  ░██     ██        ░▒▓██ 
 ██  ▒██▒  ██▒  ███  ██    ██  ███  ███     ██     █▒░  ▒██ 
 ███████   ████████  ██    ██  ▒███████  ████████  ████████ 
 █████▒     ▓███░██  ██    ██   ▒███░██  ████████  ░▓████▓  `,

    // Modelo 13
    `                                                                     
      ##### ##                               ##                      
   /#####  /##                                ##    #                
 //    /  / ###                               ##   ###               
/     /  /   ###                              ##    #                
     /  /     ###                             ##                     
    ## ##      ##    /###   ###  /###     ### ##  ###        /###    
    ## ##      ##   / ###  / ###/ #### / ######### ###      / #### / 
    ## ##      ##  /   ###/   ##   ###/ ##   ####   ##     ##  ###/  
    ## ##      ## ##    ##    ##    ##  ##    ##    ##    ####       
    ## ##      ## ##    ##    ##    ##  ##    ##    ##      ###      
    #  ##      ## ##    ##    ##    ##  ##    ##    ##        ###    
       /       /  ##    ##    ##    ##  ##    ##    ##          ###  
  /###/       /   ##    /#    ##    ##  ##    /#    ##     /###  ##  
 /   ########/     ####/ ##   ###   ###  ####/      ### / / #### /   
/       ####        ###   ##   ###   ###  ###        ##/     ###/    
#                                                                    
 ##                                                                  `,

    // Modelo 14
    `________              _____________        
___  __ \\_____ _____________  /__(_)_______
__  / / /  __ \`/_  __ \\  __  /__  /__  ___/
_  /_/ // /_/ /_  / / / /_/ / _  / _(__  ) 
/_____/ \\__,_/ /_/ /_/\\__,_/  /_/  /____/  `,

    // Modelo 15
    `                             
                            ████                     
                         █   █▓   ██▓                
                          ███████████░               
                ▒████████   ▓█████░                  
               ░██████████                           
                ░█      ▓█    ▒███████               
                        █▓   ████▓    █              
                   █████░   ████░     ▓▓             
                   ░████▓░▒████       ▒█             
            ▒           ██▓           ▓█             
            ░▓           ██░ ░       ███             
             █▓          ██▓ ░█▓  ▒████░             
              ██▒       ███░  ████████▒              
               ███████████▓    ░█████                
                 ▓███████                            `,

    // Modelo 16
    `                                            
                     █                     
                   █████                   
                 ███   ███                 
                ███     ███                
                  ███  ██                  
            ██      ███       █            
          █████    █  ███   ██████         
        ██       ██       ██     ██        
        ██     ███      ██       ██        
         ███  ██  ███  ██  ███  ██         
           ███      ███      ███           
         ██  ███  ██  ███  ██  ███         
        ██       ██       ██     ██        
        ██     ██       ██       ██        
          █████    ██  █    █████          
            ██       ██       █            
                  ██   ██                  
                ███     ███                
                 ███   ███                 
                   █████                   
                     █                     `,
];

// Modelo para a base da página
const footerLogo = `                               √≈≠≠≠∞                                
                           π÷×≠π    π∞××∞                            
                          ××            =-π                          
                         ×∞      √∞      π+√                         
                        ≠=     ×+++++     ∞÷                         
                        ×≈    π-+++++∞     ×π                        
                        ÷≠     √++++∞     π×                         
                        √×      πππππ     ×≠                         
                         ∞×π ≠++++++++×  -=                          
                            ÷++++++++++×                             
                           -+++++++++++++                            
                          ×+++++++++++++++√                          
                        π-++++++=-+÷+++++++∞                         
                        ++++++≠  ≈  ∞++++++∞                        
                      ∞++++++++++--++++++++++≠                       
                     ≠++++++++++++++++++++++++×                      
                     ≈========================≠                      `;

// Índice atual do logo exibido
let currentLogoIndex = 0;

// Função para rotacionar o logo de forma aleatória
function rotateLogo() {
    const asciiContainer = document.querySelector('.ascii-art pre');
    if (!asciiContainer) return;

    // Animação de fade-out
    asciiContainer.style.opacity = '0';

    setTimeout(() => {
        // Escolhe um novo índice aleatório diferente do atual
        let nextIndex;
        do {
            nextIndex = Math.floor(Math.random() * asciiLogos.length);
        } while (nextIndex === currentLogoIndex && asciiLogos.length > 1);
        
        currentLogoIndex = nextIndex;
        asciiContainer.textContent = asciiLogos[currentLogoIndex];

        // Animação de fade-in
        asciiContainer.style.opacity = '1';
    }, 500); 
}

// Inicia a rotação a cada 2 segundos (2000ms)
setInterval(rotateLogo, 2000);

// Configuração inicial quando o documento carregar
document.addEventListener('DOMContentLoaded', () => {
    // 1. Configura a transição do logo do topo
    const asciiContainer = document.querySelector('.ascii-art pre');
    if (asciiContainer) {
        asciiContainer.style.transition = 'opacity 0.5s ease-in-out';
    }

    // 2. Carrega o logo do rodapé (Base)
    const footerContainer = document.getElementById('footer-ascii');
    if (footerContainer) {
        footerContainer.textContent = footerLogo;

        // Revela o rodapé quando o usuário rolar até ele
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    footerContainer.classList.add('revealed');
                }
            });
        }, { threshold: 0.1 }); // Começa a revelar quando 10% estiver visível

        observer.observe(footerContainer);
    }
});
